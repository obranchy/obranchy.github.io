"use client";

import {
    useId,
    useEffect,
    useLayoutEffect,
    useRef,
    type CSSProperties,
    type Ref as ReactRef,
    type ButtonHTMLAttributes,
    type ElementType,
} from "react";

type Point = readonly [number, number];
type Curve = readonly [Point, Point, Point, Point];
type Half = readonly [Curve, Curve];

export type Corner = "TL" | "TR" | "BL" | "BR";
export type Variant = "Fill" | "Outline" | "Glass";

const AppleCurve: Half = [
    [
        [1.528665, 0],
        [1.088493, 0],
        [0.868407, 0],
        [0.669934, 0.065496],
    ],
    [
        [0.631494, 0.074911],
        [0.502159, 0.121985],
        [0.38655, 0.196463],
        [0.291507, 0.291507],
    ],
];
const CircleCurve: Half = [
    [
        [1, 0],
        [0.87162, 0],
        [0.744425, 0.024727],
        [0.625393, 0.072816],
    ],
    [
        [0.625393, 0.072816],
        [0.500897, 0.123116],
        [0.387834, 0.197949],
        [0.292893, 0.292893],
    ],
];

const SmoothExtent = 0.528665;
const AllCorners: Corner[] = ["TL", "TR", "BL", "BR"];

const Clamp = (Value: number, Min: number, Max: number) =>
    Math.min(Math.max(Value, Min), Max);
const Format = ([X, Y]: Point) => `${+X.toFixed(3)} ${+Y.toFixed(3)}`;

function BuildHalf(Smooth: number, Radius: number): Curve[] {
    return CircleCurve.map(
        (Segment, s) =>
            Segment.map(([X, Y], i) => {
                const [AppleX, AppleY] = AppleCurve[s][i];

                return [
                    (X + (AppleX - X) * Smooth) * Radius,
                    (Y + (AppleY - Y) * Smooth) * Radius,
                ] as const;
            }) as unknown as Curve,
    );
}

const Reverse = (Curves: Curve[]) =>
    [...Curves].reverse().map(([A, B, C, D]) => [D, C, B, A] as Curve);

export function GetSquirclePath(
    Width: number,
    Height: number,
    Radius: number,
    Corners: Corner[] = AllCorners,
) {
    if (Width <= 0 || Height <= 0) return "";

    const R = Clamp(Radius, 0, Math.min(Width, Height) / 2);
    const Has = (Name: Corner) => Corners.includes(Name);

    const GetSmooth = (Length: number, IsBothSides: boolean) =>
        R > 0
            ? Clamp(
                  ((IsBothSides ? Length / 2 : Length) / R - 1) / SmoothExtent,
                  0,
                  1,
              )
            : 0;

    const SmoothX = GetSmooth(
        Width,
        (Has("TL") || Has("BL")) && (Has("TR") || Has("BR")),
    );
    const SmoothY = GetSmooth(
        Height,
        (Has("TL") || Has("TR")) && (Has("BL") || Has("BR")),
    );

    const BuildCorner = (Name: Corner) => {
        const IsRight = Name[1] === "R";
        const IsBottom = Name[0] === "B";
        const Map = ([U, V]: Point): Point => [
            IsRight ? Width - U : U,
            IsBottom ? Height - V : V,
        ];

        if (!Has(Name) || R === 0) {
            return [`L ${Format(Map([0, 0]))}`];
        }

        const Horizontal = BuildHalf(SmoothX, R);
        const Vertical = BuildHalf(SmoothY, R);

        const Middle = (Horizontal[1][3][0] + Vertical[1][3][0]) / 2;
        const Join = (Curves: Curve[]): Curve[] => [
            Curves[0],
            [Curves[1][0], Curves[1][1], Curves[1][2], [Middle, Middle]],
        ];

        const H = Join(Horizontal).map((C) => C.map(Map) as unknown as Curve);
        const V = Join(Vertical).map(
            (C) => C.map(([X, Y]) => Map([Y, X])) as unknown as Curve,
        );

        const Curves =
            IsRight !== IsBottom
                ? [...H, ...Reverse(V)]
                : [...V, ...Reverse(H)];

        return Curves.map(
            ([A, B, C, D]) =>
                `L ${Format(A)} C ${Format(B)} ${Format(C)} ${Format(D)}`,
        );
    };

    const Commands = (["TL", "TR", "BR", "BL"] as Corner[]).flatMap(
        BuildCorner,
    );

    return Commands.join(" ").replace(/^L/, "M") + " Z";
}

// * useLayoutEffect warns on the server in React 18 * //
const useIsomorphicLayoutEffect =
    typeof window === "undefined" ? useEffect : useLayoutEffect;

// * The same sizes are calculated only once * //
const PathCache = new globalThis.Map<string, string>();
const PathCacheLimit = 200;

function GetCachedPath(
    Width: number,
    Height: number,
    Radius: number,
    Corners: string,
) {
    const Key = `${Width}_${Height}_${Radius}_${Corners}`;
    let Path = PathCache.get(Key);

    if (Path === undefined) {
        Path = GetSquirclePath(
            Width,
            Height,
            Radius,
            Corners.split(" ") as Corner[],
        );

        // * Oldest path is removed first * //
        if (PathCache.size >= PathCacheLimit) {
            PathCache.delete(PathCache.keys().next().value as string);
        }
        PathCache.set(Key, Path);
    }

    return Path;
}

// * One ResizeObserver for all squircles on the page * //
type Listener = (Width: number, Height: number) => void;

const Listeners = new WeakMap<Element, Listener>();
let SharedObserver: ResizeObserver | undefined;

function Observe(Element: HTMLElement, OnResize: Listener) {
    SharedObserver ??= new ResizeObserver((Entries) => {
        for (const Entry of Entries) {
            // * borderBoxSize doesn't force layout, offsetWidth is for old browsers * //
            const Box = Entry.borderBoxSize?.[0];
            const Target = Entry.target as HTMLElement;

            Listeners.get(Target)?.(
                Box ? Box.inlineSize : Target.offsetWidth,
                Box ? Box.blockSize : Target.offsetHeight,
            );
        }
    });

    Listeners.set(Element, OnResize);
    SharedObserver.observe(Element, { box: "border-box" });

    return () => {
        Listeners.delete(Element);
        SharedObserver?.unobserve(Element);
    };
}

export interface SquircleProps extends ButtonHTMLAttributes<HTMLElement> {
    as?: ElementType;
    href?: string;
    radius?: number;
    corners?: Corner[];
    variant?: Variant;
    color?: string;
    thickness?: number;
    borderColor?: string;
    borderWidth?: number;
    sideAlpha?: number;
    clip?: boolean;
    // * Size in px if it is known. Then the squircle is already in the HTML from the server, no flash at all * //
    initialWidth?: number;
    initialHeight?: number;
}

export default function Squircle({
    as = "div",
    radius = 9999,
    corners = AllCorners,
    variant = "Fill",
    color = "currentColor",
    thickness = 1,
    borderColor,
    borderWidth = 1,
    sideAlpha = 0,
    clip = false,
    initialWidth,
    initialHeight,
    style,
    children,
    ...Props
}: SquircleProps) {
    const Ref = useRef<HTMLElement>(null);
    const SvgRef = useRef<SVGSVGElement>(null);
    const FallbackRef = useRef<HTMLSpanElement>(null);
    const Id = useId().replace(/:/g, "");
    const CornerKey = corners.join(" ");

    // * Known size: the path is made while rendering, so it is in the HTML before any JavaScript * //
    const Initial =
        initialWidth && initialHeight
            ? GetCachedPath(initialWidth, initialHeight, radius, CornerKey)
            : "";

    // * Path is written to the DOM directly, React doesn't re-render on resize * //
    useIsomorphicLayoutEffect(() => {
        const Element = Ref.current;
        if (!Element) return;

        const StopObserving = Observe(Element, (Width, Height) => {
            if (Width <= 0 || Height <= 0) return;

            const Path = GetCachedPath(Width, Height, radius, CornerKey);
            const Svg = SvgRef.current;

            Svg?.querySelectorAll("path").forEach((Node) =>
                Node.setAttribute("d", Path),
            );

            const Gradient = Svg?.querySelector("linearGradient");
            if (Gradient) {
                const Edge = Clamp(
                    (Math.min(radius, Width / 2, Height / 2) *
                        (1 + SmoothExtent)) /
                        Height,
                    0,
                    0.5,
                );
                const Stops = Gradient.querySelectorAll("stop");

                Gradient.setAttribute("y2", `${Height}`);
                Stops[1].setAttribute("offset", `${Edge}`);
                Stops[2].setAttribute("offset", `${1 - Edge}`);
            }

            if (clip) {
                Element.style.clipPath = `path("${Path}")`;
                Element.style.borderRadius = "0";
                Element.style.overflow = "visible";
            }

            if (FallbackRef.current) {
                FallbackRef.current.style.display = "none";
            }
        });

        return () => {
            StopObserving();

            if (clip) {
                Element.style.clipPath = "";
            }
        };
    }, [as, radius, CornerKey, variant, clip]);

    const Tag = as as "div";

    // * Usual CSS corners, visible before JavaScript is loaded * //
    const FallbackRadius = (["TL", "TR", "BR", "BL"] as Corner[])
        .map((Name) => (corners.includes(Name) ? `${radius}px` : "0px"))
        .join(" ");

    const Style: CSSProperties = {
        position: "relative",
        isolation: "isolate",

        ...(as === "button"
            ? { border: "none", background: "none", cursor: "pointer" }
            : null),
        ...(clip
            ? Initial
                ? { clipPath: `path("${Initial}")` }
                : { borderRadius: FallbackRadius, overflow: "hidden" }
            : null),
        ...style,
    };

    const LayerStyle: CSSProperties = {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none",
    };

    return (
        <Tag
            ref={Ref as ReactRef<HTMLDivElement>}
            {...(as === "button" ? { type: "button" } : null)}
            {...Props}
            style={Style}
        >
            <span
                ref={FallbackRef}
                aria-hidden
                style={{
                    ...LayerStyle,
                    borderRadius: FallbackRadius,
                    display: Initial ? "none" : undefined,
                    ...(variant === "Fill" ? { backgroundColor: color } : null),
                    boxShadow: [
                        variant === "Fill"
                            ? undefined
                            : `inset 0 0 0 ${thickness}px ${color}`,
                        borderColor && borderWidth > 0
                            ? `inset 0 0 0 ${borderWidth}px ${borderColor}`
                            : undefined,
                    ]
                        .filter(Boolean)
                        .join(", ") || undefined,
                }}
            />
            <svg
                ref={SvgRef}
                aria-hidden
                style={{ ...LayerStyle, overflow: "visible" }}
            >
                <defs>
                    <clipPath id={`BorderClip${Id}`}>
                        <path d={Initial || undefined} />
                    </clipPath>
                </defs>
                {variant === "Fill" ? (
                    <path fill={color} d={Initial || undefined} />
                ) : (
                    <>
                        <defs>
                            <clipPath id={`Clip${Id}`}>
                                <path d={Initial || undefined} />
                            </clipPath>
                            {variant === "Glass" && (
                                <linearGradient
                                    id={`Glass${Id}`}
                                    gradientUnits="userSpaceOnUse"
                                    x1={0}
                                    y1={0}
                                    x2={0}
                                >
                                    <stop offset={0} stopColor={color} />
                                    <stop
                                        stopColor={color}
                                        stopOpacity={sideAlpha}
                                    />
                                    <stop
                                        stopColor={color}
                                        stopOpacity={sideAlpha}
                                    />
                                    <stop offset={1} stopColor={color} />
                                </linearGradient>
                            )}
                        </defs>

                        <path
                            fill="none"
                            d={Initial || undefined}
                            stroke={
                                variant === "Glass" ? `url(#Glass${Id})` : color
                            }
                            strokeWidth={thickness * 2}
                            clipPath={`url(#Clip${Id})`}
                        />
                    </>
                )}
                {borderColor && borderWidth > 0 && (
                    <path
                        fill="none"
                        d={Initial || undefined}
                        stroke={borderColor}
                        strokeWidth={borderWidth * 2}
                        clipPath={`url(#BorderClip${Id})`}
                    />
                )}
            </svg>
            {children}
        </Tag>
    );
}
