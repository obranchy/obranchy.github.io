import React from "react";

export default function SmallDesc({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={`flex flex-row items-center justify-center ${className}`}
        >
            <p className="md:text-sm text-xs font-medium py-2">{children}</p>
        </div>
    );
}
