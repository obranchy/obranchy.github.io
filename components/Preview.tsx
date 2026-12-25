import React from "react";
import Squircle from "./Squircle";

export function Preview({
    className,
    children,
}: {
    className: string;
    children?: React.ReactNode;
}) {
    return (
        <Squircle
            radius={20}
            className={`w-full aspect-video! flex flex-row items-center justify-center relative ${className}`}
            color="var(--background2)"
            clip={true}
        >
            {/* <div className="absolute grid-pattern-lines w-600 h-600 -translate-1/2 top-1/2 left-1/2"></div> */}
            {children}
        </Squircle>
    );
}
