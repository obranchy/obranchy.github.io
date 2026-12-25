import Squircle from "./Squircle";

export function Video({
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
            className={`w-full ${className} select-none`}
            color="var(--background2)"
            clip={true}
        >
            <video src={src} aria-label={alt} controls className="w-full!" />
        </Squircle>
    );
}
