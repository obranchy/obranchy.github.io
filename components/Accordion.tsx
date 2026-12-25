"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

type AccordionProps = {
    title: ReactNode;
    children: ReactNode;
    className?: string;
    defaultOpen?: boolean;
};

export default function Accordion({
    title,
    children,
    className = "",
    defaultOpen = false,
}: AccordionProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const contentId = useId();

    return (
        <div className={`${className} w-[calc(100%+36px)] self-center`}>
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => setIsOpen((open) => !open)}
                className="flex w-full cursor-pointer items-center justify-start gap-2 h-10.5 text-left  px-4.5"
            >
                <ChevronDown
                    aria-hidden="true"
                    className={`size-5 shrink-0 transition-transform duration-200 ease-in-out text-foreground2 ${isOpen ? "rotate-180" : ""}`}
                />
                <span>{title}</span>
            </button>
            <div
                id={contentId}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`w-full grid transition-[grid-template-rows] duration-200 ease-in-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
                <div className="min-h-0 overflow-hidden">
                    <div id="accordion-layout" className="px-4.5 flex flex-col">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
