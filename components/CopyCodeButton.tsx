"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "./Button";
import SquareOnSquare from "./icons/square.on.square";

async function copyTextToClipboard(text: string) {
    let clipboardError: unknown;

    if (navigator.clipboard?.writeText) {
        try {
            await navigator.clipboard.writeText(text);
            return;
        } catch (error) {
            clipboardError = error;
        }
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);

    let copied = false;
    try {
        textarea.focus();
        textarea.select();
        copied = document.execCommand("copy");
    } finally {
        textarea.remove();
    }

    if (!copied) {
        throw clipboardError ?? new Error("The browser could not copy the code.");
    }
}

export default function CopyCodeButton({ text }: { text: string }) {
    const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [isCopied, setIsCopied] = useState(false);

    useEffect(
        () => () => {
            if (copyTimeoutRef.current) {
                clearTimeout(copyTimeoutRef.current);
            }
        },
        [],
    );

    const copyCode = async () => {
        try {
            await copyTextToClipboard(text);
        } catch (error) {
            console.error("Failed to copy code to clipboard", error);
            return;
        }

        setIsCopied(true);
        if (copyTimeoutRef.current) {
            clearTimeout(copyTimeoutRef.current);
        }
        copyTimeoutRef.current = setTimeout(() => {
            setIsCopied(false);
            copyTimeoutRef.current = null;
        }, 1000);
    };

    return (
        <div className="flex flex-row w-auto right-0 items-center justify-end absolute h-10.5 px-1.25 z-20">
            <Button
                size="none"
                className="px-0! w-8! h-8!"
                color="var(--secondary)"
                stretchOnDrag={true}
                scaleOnHold={1.2}
                brightnessOnHold={220}
                onClick={copyCode}
            >
                {isCopied ? (
                    <Check className="size-4" />
                ) : (
                    <SquareOnSquare className="size-4" />
                )}
            </Button>
        </div>
    );
}
