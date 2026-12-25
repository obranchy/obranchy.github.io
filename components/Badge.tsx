import React from "react";
import Squircle from "./Squircle";

export default function Badge({
    children,
    className,
    color = "var(--red)",
}: {
    children: React.ReactNode;
    className?: string;
    color?: string;
}) {
    return (
        <Squircle
            radius={999}
            color={color}
            className={`px-2.25 py-0.75 text-md font-semibold flex flex-row items-center justify-center ${className} w-fit`}
        >
            {children}
        </Squircle>
    );
}
