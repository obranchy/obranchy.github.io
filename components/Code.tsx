import { isValidElement, type ReactNode } from "react";
import Squircle from "./Squircle";
import CopyCodeButton from "./CopyCodeButton";
import { codeToHtml } from "shiki";

function extractCodeAndLang(src: ReactNode): { rawCode: string; lang: string } {
    if (typeof src === "string") {
        return { rawCode: src, lang: "luau" };
    }

    // MDX оборачивает содержимое <pre> в элемент <code> с пропсами children и className
    if (isValidElement(src)) {
        const props = src.props as {
            children?: ReactNode;
            className?: string;
        };

        const rawCode =
            typeof props.children === "string"
                ? props.children
                : Array.isArray(props.children)
                  ? props.children.join("")
                  : "";

        const languageClass = props.className
            ?.split(/\s+/)
            .find((c) => c.startsWith("language-"));
        const lang = languageClass?.slice("language-".length) || "luau";

        return { rawCode, lang };
    }

    return { rawCode: "", lang: "luau" };
}

export default async function Code({
    src,
    isTopbar,
}: {
    src: ReactNode;
    isTopbar?: boolean;
}) {
    const { rawCode, lang } = extractCodeAndLang(src);

    // Убираем возможный лишний перенос строки в конце, который часто добавляет MDX
    const cleanCode = rawCode.replace(/\n$/, "");

    const html = cleanCode
        ? await codeToHtml(cleanCode, {
              lang,
              theme: "catppuccin-mocha",
          })
        : "";

    return (
        <div className="flex flex-col w-full! relative flex-1">
            <CopyCodeButton text={cleanCode} />
            <Squircle radius={21} clip={true} color="var(--background2)">
                <div className="md:text-sm! text-xs min-h-10.5 overflow-x-scroll w-full! relative md:py-2.75 py-3.25 px-3.75 pr-12! [&_pre]:bg-transparent!">
                    {!html ? (
                        <pre>{src}</pre>
                    ) : (
                        <div
                            className="w-fit"
                            dangerouslySetInnerHTML={{ __html: html }}
                        />
                    )}
                </div>
            </Squircle>
        </div>
    );
}
