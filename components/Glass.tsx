export function Glass() {
    return (
        <span
            className="
                        absolute top-0 left-0 w-full h-full rounded-full inset-0 
                        dark:shadow-[1.25px_0px_0px_-0.75px_#000,-1.25px_0px_0px_-0.75px_#000,0px_0px_0px_0.5px_#000,0px_8px_15px_0px_rgba(0,0,0,0.12)] 
                        shadow-[1.25px_0px_0px_-0.75px_#00000024,-1.25px_0px_0px_-0.75px_#00000024,0px_0px_0px_0.5px_#00000018,0px_8px_15px_0px_rgba(0,0,0,0.06)] 

                        bg-white/30 dark:bg-transparent
                    "
        >
            <span
                className="pointer-events-none absolute inset-0 rounded-full dark:hidden"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.03) 30%, rgba(255,255,255,0) 60%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.2) 86%, rgba(255,255,255,0.3) 100%)",
                }}
            />
            <span
                className="pointer-events-none absolute inset-0 rounded-full hidden dark:block"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(255,255,255,0) 15%, rgba(255,255,255,0) 20%, rgba(255,255,255,0.03) 64%, rgba(255,255,255,0.05) 100%)",
                }}
            />
            <span
                className="pointer-events-none absolute inset-0 rounded-full dark:opacity-30"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.16) 14%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.16) 86%, rgba(255,255,255,0.95) 100%)",
                    WebkitMask:
                        "radial-gradient(closest-side, transparent calc(100% - 0.8px), #000 calc(100% - 1px))",
                    mask: "radial-gradient(closest-side, transparent calc(100% - 0.8px), #000 calc(100% - 0.4px))",
                }}
            />
        </span>
    );
}
