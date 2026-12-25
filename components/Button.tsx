"use client";

import React, { useState, useRef } from "react";
import Spring from "./data/Spring";
import { Glass } from "./Glass";
import Link from "next/link";
import Squircle from "./Squircle";

type ButtonProps = {
    children?: React.ReactNode;
    className?: string;
    isBorder?: boolean;
    isStroke?: boolean;
    size?: "none" | "xs" | "sm" | "md" | "lg";
    stretchOnDrag?: boolean;
    scaleOnHold?: number;
    brightnessOnHold?: number;
    color?: string;
    href?: string;
    ref?: any;
    onClick?: () => void;
};

const Sizes = {
    none: "p-0 w-5 h-5",
    xs: "px-1.75 h-7",
    sm: "px-2.5 h-7",
    md: "px-3 h-8",
    lg: "px-3.5 h-9",
};

export function Button({
    children,
    className,
    size = "md",
    stretchOnDrag = false,
    scaleOnHold = 1,
    brightnessOnHold = 100,
    color,
    href,
    ref,
    onClick,
    isBorder,
    isStroke,
}: ButtonProps) {
    const [IsHolding, SetIsHolding] = useState(false);
    const [IsHovering, SetIsHovering] = useState(false);
    const [Scale, SetScale] = useState({ X: 1, Y: 1 });
    const [Offset, SetOffset] = useState({ X: 0, Y: 0 });
    const [IsReleasing, SetIsReleasing] = useState(false);

    const Start = useRef({ X: 0, Y: 0 });
    const RectRef = useRef({ W: 1, H: 1 });

    const SoftClamp = (V: number, Limit: number) => {
        const Sign = V > 0 ? 1 : -1;
        const Abs = Math.abs(V);
        return Sign * Limit * (1 - Math.exp(-Abs / Limit));
    };

    const EaseIn = (D: number) => {
        const Abs = Math.abs(D);
        const K = 0.0024;
        return 1 + (1 - Math.exp(-Abs * K));
    };

    const OnDown = (E: React.PointerEvent) => {
        SetIsHolding(true);
        Start.current = { X: E.clientX, Y: E.clientY };
        E.currentTarget.setPointerCapture(E.pointerId);

        const Rect = (
            E.currentTarget as HTMLDivElement
        ).getBoundingClientRect();

        RectRef.current = {
            W: Rect.width | 0,
            H: Rect.height | 0,
        };
    };

    const OnMove = (E: React.PointerEvent) => {
        if (!IsHolding) return;

        if (!stretchOnDrag) return;

        const Dx = E.clientX - Start.current.X;
        const Dy = E.clientY - Start.current.Y;

        const AbsX = Math.abs(Dx);
        const AbsY = Math.abs(Dy);
        const Total = Math.max(AbsX + AbsY, 1);

        const WeightX = AbsX / Total;
        const WeightY = AbsY / Total;

        const Ease = (D: number) => {
            const Abs = Math.abs(D);
            const K = 0.0029;
            const T = 1 - Math.exp(-Abs * K);
            return 1 + T * T * 0.9;
        };

        const RawX = Ease(Dx);
        const RawY = Ease(Dy);

        const GrowX = (RawX - 1) * WeightX;
        const GrowY = (RawY - 1) * WeightY;

        const ShrinkFactor = 0.02;

        const MaxStretch = 0.28;
        const SoftStretch = (V: number) =>
            MaxStretch * (1 - Math.exp(-V / MaxStretch));

        const ScaleX = 1 + SoftStretch(GrowX) - GrowY * ShrinkFactor * 0.5;
        const ScaleY = 1 + SoftStretch(GrowY) - GrowX * ShrinkFactor * 0.5;

        SetScale({
            X: Math.max(0.92, ScaleX),
            Y: Math.max(0.92, ScaleY),
        });

        const BaseOffsetX = Dx * 0.1;
        const BaseOffsetY = Dy * 0.1;

        const CompensationX = GrowX * Dx * 0.5;
        const CompensationY = GrowY * Dy * 0.5;

        const W = RectRef.current.W;
        const H = RectRef.current.H;

        const RatioX = W > H ? W / H : 1;
        const RatioY = H > W ? H / W : 1;

        const RawOffsetX = (BaseOffsetX + CompensationX) * (RatioX * 0.12);
        const RawOffsetY = (BaseOffsetY + CompensationY) * (RatioY * 0.12);

        const MaxOffset = 23;
        const SoftClamp = (V: number, Limit: number) => {
            const Sign = V > 0 ? 1 : -1;
            return Sign * Limit * (1 - Math.exp(-Math.abs(V) / Limit));
        };

        SetOffset({
            X: SoftClamp(RawOffsetX, MaxOffset),
            Y: SoftClamp(RawOffsetY, MaxOffset),
        });
    };

    const OnUp = (E: React.PointerEvent) => {
        SetIsHolding(false);
        SetIsReleasing(true);

        SetScale({ X: 1, Y: 1 });
        SetOffset({ X: 0, Y: 0 });

        setTimeout(() => {
            SetIsReleasing(false);
        }, 250);

        E.currentTarget.releasePointerCapture(E.pointerId);
    };
    const OnEnter = (E: React.PointerEvent) => {
        SetIsHovering(true);
    };
    const OnLeave = (E: React.PointerEvent) => {
        SetIsHovering(false);
    };

    const Content = (
        <>
            {isBorder && <Glass />}
            <Squircle
                className={`pointer-events-none z-91 absolute! top-0 left-0 inset-0 transition-colors duration-50`}
                color={IsHovering ? "#ffffff10" : "transparent"}
            ></Squircle>

            <Squircle
                color={color}
                className="absolute! top-0 left-0 w-full h-full z-0"
            ></Squircle>
            <span
                className={`z-90! font-normal ${Sizes[size]} flex flex-row items-center justify-center gap-2`}
            >
                {children}
            </span>
        </>
    );

    const RootProps = {
        className: `relative rounded-full flex flex-row items-center justify-center gap-2 touch-none select-none cursor-pointer backdrop-blur-[2px] ${className}`,
        onPointerDown: OnDown,
        onPointerMove: OnMove,
        onPointerUp: OnUp,
        onPointerCancel: OnUp,
        onPointerEnter: OnEnter,
        onPointerLeave: OnLeave,
        onClick,
        ref,
        style: {
            transform: `
                translateY(0)
                translate(${Offset.X}px, ${Offset.Y}px)
                scale(${IsHolding ? scaleOnHold : 1}, ${IsHolding ? scaleOnHold : 1})
                scale(${Scale.X}, ${Scale.Y})
            `,
            zIndex: IsHolding ? 999 : 0,
            transition: `
                opacity 1.2s ${Spring},
                transform ${IsHolding ? "0.6s" : IsReleasing ? "0.7s" : "0.4s"} ${Spring},
                filter 0.3s ease
            `,
        },
    };

    return href ? (
        <Link {...RootProps} href={href} draggable={false}>
            {Content}
        </Link>
    ) : (
        <div {...RootProps}>{Content}</div>
    );
}
