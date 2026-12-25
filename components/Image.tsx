/* eslint-disable @next/next/no-img-element */
import Squircle from "./Squircle";

export function Image({
    src,
    alt,
    className,
}: {
    src: string;
    alt: string;
    className: string;
}) {
    return (
        <Squircle
            radius={20}
            className={`relative w-full ${className} select-none`}
            color="var(--background2)"
            clip={true}
        >
            <img src={src} alt={alt} className="w-full!" />
            <Squircle
                radius={20}
                className="select-none z-10"
                style={{ position: "absolute", inset: 0 }}
                color="transparent"
                borderWidth={1}
                borderColor="#ffffff0a"
            ></Squircle>
        </Squircle>
    );
}
