import { Button } from "./Button";
//import { Equal, Sun } from "lucide-react";
import { ProgressiveBlur } from "./ProgressiveBlur";

import { Drawer } from "vaul";

type NavbarProps = {
    title?: string;
};

export default function Navbar({ title = "Branchy" }: NavbarProps) {
    return (
        <nav className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-18 flex flex-row items-center justify-between p-4.5 lg:px-[20%] z-50 backdrop-blur-lg">
            {/* <ProgressiveBlur
                backgroundColor="var(--background)"
                className="h-[150%]! bottom-0"
                blurAmount="10px"
            /> */}

            <span className="text-lg font-medium text-foreground select-none z-10">
                {title}
            </span>

            <div className="flex flex-row items-center justify-center gap-2 z-10"></div>

            <div className="flex flex-row items-center justify-center gap-2 z-10">
                {/* <Button
                    size="lg"
                    isBorder={true}
                    className="px-0! w-9 bg-white/15"
                    stretchOnDrag={true}
                    scaleOnHold={1.2}
                    brightnessOnHold={220}
                >
                    <Sun className="size-4.5" />
                </Button> */}
                <Drawer.Trigger>
                    <Button
                        size="lg"
                        isBorder={true}
                        className="px-0! w-9 "
                        color="var(--secondary)"
                        stretchOnDrag={true}
                        scaleOnHold={1.2}
                        brightnessOnHold={220}
                    >
                        <svg
                            version="1.1"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 69.3281 40.4912"
                            className="size-4"
                        >
                            <g>
                                <rect
                                    height="40.4912"
                                    opacity="0"
                                    width="69.3281"
                                    x="0"
                                    y="0"
                                />
                                <path
                                    d="M4.43262 9.01465L64.8955 9.01465C67.2861 9.01465 69.3281 6.97266 69.3281 4.53223C69.3281 2.0918 67.2861 0.0996094 64.8955 0.0996094L4.43262 0.0996094C2.04199 0.0996094 0 2.0918 0 4.53223C0 6.97266 2.04199 9.01465 4.43262 9.01465ZM4.43262 40.4912L64.8955 40.4912C67.2861 40.4912 69.3281 38.499 69.3281 36.0586C69.3281 33.6182 67.2861 31.5762 64.8955 31.5762L4.43262 31.5762C2.04199 31.5762 0 33.6182 0 36.0586C0 38.499 2.04199 40.4912 4.43262 40.4912Z"
                                    fill="currentColor"
                                />
                            </g>
                        </svg>
                    </Button>
                </Drawer.Trigger>
            </div>
        </nav>
    );
}
