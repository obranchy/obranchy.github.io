"use client";

import {
    Children,
    isValidElement,
    useId,
    useState,
    type KeyboardEvent,
    type ReactElement,
    type ReactNode,
} from "react";
import Squircle from "./Squircle";

type TabProps = {
    label: ReactNode;
    children: ReactNode;
};

export function Tab({ children }: TabProps) {
    return <>{children}</>;
}

type TabElement = ReactElement<TabProps>;

function IsTabElement(element: ReactNode): element is TabElement {
    return (
        isValidElement<{ label?: ReactNode }>(element) &&
        Object.hasOwn(element.props, "label")
    );
}

type TabsProps = {
    children: ReactNode;
    className?: string;
};

export default function Tabs({ children, className = "" }: TabsProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const id = useId();
    const childrenWithoutWhitespace = Children.toArray(children).filter(
        (child) => typeof child !== "string" || child.trim() !== "",
    );

    const tabs = childrenWithoutWhitespace.map((child) => {
        if (!IsTabElement(child)) {
            throw new Error("Tabs children must be <Tab> elements.");
        }

        return child;
    });

    if (tabs.length === 0) return null;

    const selectedIndex = Math.min(activeIndex, tabs.length - 1);
    const tabWidth = `calc((100% - 8px) / ${tabs.length})`;

    const handleKeyDown = (
        event: KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) => {
        let nextIndex: number;

        switch (event.key) {
            case "ArrowRight":
                nextIndex = (index + 1) % tabs.length;
                break;
            case "ArrowLeft":
                nextIndex = (index - 1 + tabs.length) % tabs.length;
                break;
            case "Home":
                nextIndex = 0;
                break;
            case "End":
                nextIndex = tabs.length - 1;
                break;
            default:
                return;
        }

        event.preventDefault();
        setActiveIndex(nextIndex);
        event.currentTarget.parentElement
            ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
            [nextIndex]?.focus();
    };

    return (
        <div className={`flex w-full flex-col gap-3 ${className}`}>
            <Squircle
                radius={999}
                color="var(--background2)"
                className="relative grid w-full p-1 h-10.5"
                style={{
                    gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))`,
                }}
                role="tablist"
            >
                <Squircle
                    radius={999}
                    color="color-mix(in srgb, var(--foreground) 8%, var(--background2))"
                    aria-hidden="true"
                    className="pointer-events-none absolute! top-1 bottom-1 z-0 transition-transform duration-200"
                    style={{
                        left: 4,
                        width: tabWidth,
                        transform: `translateX(${selectedIndex * 100}%)`,
                    }}
                />
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        id={`${id}-tab-${index}`}
                        type="button"
                        role="tab"
                        aria-selected={selectedIndex === index}
                        aria-controls={`${id}-panel-${index}`}
                        tabIndex={selectedIndex === index ? 0 : -1}
                        onClick={() => setActiveIndex(index)}
                        onKeyDown={(event) => handleKeyDown(event, index)}
                        className="relative z-10 flex h-full cursor-pointer items-center justify-center rounded-full px-4 text-center text-foreground transition-colors duration-200 text-sm font-medium"
                    >
                        {tab.props.label}
                    </button>
                ))}
            </Squircle>
            {tabs.map((tab, index) => (
                <div
                    key={index}
                    id={`${id}-panel-${index}`}
                    role="tabpanel"
                    aria-labelledby={`${id}-tab-${index}`}
                    hidden={selectedIndex !== index}
                    tabIndex={selectedIndex === index ? 0 : -1}
                    className="flex flex-col gap-0"
                >
                    {tab.props.children}
                </div>
            ))}
        </div>
    );
}
