"use client";

import { useEffect, useState } from "react";
import Squircle from "./Squircle";
import { codeToHtml } from "shiki";

function HighlightedCell(
    cell: string,
    row: string[],
    index: number,
    type: "default" | "types" | "api",
    isFirst: boolean,
) {
    const isLast = index == row.length - 1;
    const isFirstCell = index == 0;
    const isSecond = index == 1;
    const isSecondType = type != "default" && isSecond && !isFirst;
    const isThirdType = type == "types" && index == 2 && !isFirst;
    const isFourthType = type == "types" && index == 3 && !isFirst;
    const isThirdAPI = type == "api" && index == 2 && !isFirst;

    const [html, setHtml] = useState<string>("");

    if (isThirdType) {
        useEffect(() => {
            const rawCode = typeof cell === "string" ? cell : "";

            if (!rawCode) return;

            const language = "luau";

            let isMounted = true;
            codeToHtml(rawCode, {
                lang: language,
                theme: "catppuccin-mocha",
            }).then((highlighted) => {
                if (isMounted) setHtml(highlighted);
            });

            return () => {
                isMounted = false;
            };
        }, [cell]);
    }
    return (
        <span
            className={`${isFirstCell && "font-medium"} ${isSecondType && "text-c-mocha-yellow"} ${isThirdType && "text-c-mocha-orange"} ${isThirdAPI && "text-c-mocha-default"} ${isFourthType && "text-c-mocha-default "}`}
            style={{
                width: isLast
                    ? "100%"
                    : isSecond
                      ? "400px"
                      : isFirstCell
                        ? "450px"
                        : "550px",
            }}
            key={index}
        >
            {html ? (
                <div
                    dangerouslySetInnerHTML={{
                        __html: html,
                    }}
                    className="[&_pre]:bg-transparent!"
                ></div>
            ) : (
                cell
            )}
        </span>
    );
}

export default function Table({
    content,
    type,
}: {
    content: string[][];
    type: "default" | "types" | "api";
}) {
    return (
        <div className="flex flex-col items-start justify-start relative overflow-x-scroll w-[calc(100%+36px)] -translate-x-1/2 left-1/2 px-4.5 ">
            {content.map((row, index) => {
                const isFirst = index == 0;

                return (
                    <Squircle
                        radius={isFirst ? 21 : 14}
                        color={
                            isFirst ? "var(--background2)" : "var(--background)"
                        }
                        key={index}
                        className={`relative ${isFirst ? "min-h-10.5 py-2.75 text-sm font-sans! font-semibold! text-foreground2" : "min-h-3.5 py-1.5 text-xs! md:text-[13px]!"} min-w-180 w-full flex flex-row items-center px-3.75   gap-4 ${!isFirst ? "text-foreground2 hover:brightness-150 transition-discrete duration-150" : ""} ${type != "default" ? "font-mono" : ""}`}
                    >
                        {/* <div className="absolute top-0 left-0 w-full h-full">
                            <Squircle
                                radius={21}
                                color={"var(--background2)"}
                                className={`w-full h-full ${!isFirst ? "hover:opacity-20" : ""} opacity-0`}
                            ></Squircle>
                        </div> */}

                        {row.map((cell, index) =>
                            HighlightedCell(cell, row, index, type, isFirst),
                        )}
                    </Squircle>
                );
            })}
        </div>
    );
}
