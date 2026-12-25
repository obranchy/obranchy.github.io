import Squircle from "../Squircle";
import { Button } from "../Button";

export default function Window() {
    return (
        <Squircle
            radius={16}
            color="#0e0e0e"
            className="w-100 h-55 xl:scale-125 2xl:scale-160 md:scale-100 scale-90 flex flex-row items-center justify-center text-white relative select-none"
        >
            <div className="h-full w-35">
                <div className="flex flex-row items-center justify-between p-1 gap-0.75">
                    <span className="text-[9px] font-medium tracking-tight h-full w-full px-1.25 flex flex-row items-center">
                        Window
                    </span>

                    <Button
                        size="none"
                        //isBorder={true}
                        className="px-0! "
                        color="var(--secondary)"
                        stretchOnDrag={true}
                        scaleOnHold={1.2}
                        brightnessOnHold={220}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            className="size-3/5"
                        >
                            <g
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            >
                                <circle cx="11.5" cy="11.5" r="9.5" />
                                <path
                                    strokeLinecap="round"
                                    d="M18.5 18.5L22 22"
                                />
                            </g>
                        </svg>
                    </Button>
                    <Button
                        size="none"
                        // isBorder={true}
                        className="px-0! "
                        color="var(--secondary)"
                        stretchOnDrag={true}
                        scaleOnHold={1.2}
                        brightnessOnHold={220}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            className="size-3/5"
                        >
                            <g
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            >
                                <path d="M2 11c0-3.771 0-5.657 1.172-6.828S6.229 3 10 3h4c3.771 0 5.657 0 6.828 1.172S22 7.229 22 11v2c0 3.771 0 5.657-1.172 6.828S17.771 21 14 21h-4c-3.771 0-5.657 0-6.828-1.172S2 16.771 2 13z" />
                                <path strokeLinecap="round" d="M15 21V3" />
                            </g>
                        </svg>
                    </Button>
                </div>
                <div className="flex flex-col items-center justify-start h-full w-full px-1">
                    <Squircle
                        className="w-full h-5 flex flex-row items-center justify-start text-[8px] px-1.5 font-medium"
                        color="#212121"
                    >
                        Tab
                    </Squircle>
                </div>
            </div>
            <div className="flex-1 h-full p-1 pl-0">
                <Squircle
                    radius={12}
                    className="w-full h-full flex flex-col items-center justify-start"
                    color="#1A1A1A"
                >
                    <div className="flex flex-row items-center w-full justify-start h-6 text-[10px] font-medium px-2">
                        Tab
                    </div>
                </Squircle>
            </div>

            {/*  */}
            <span className="absolute -translate-x-1/2 left-1/2 w-16 h-0.75 -bottom-2 bg-white/20 rounded-full"></span>

            <div className="absolute -right-2 -bottom-2">
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="opacity-20"
                >
                    <path
                        d="M15.6647 1.50037C15.377 2.68772 15.0036 3.75445 14.5193 4.75303C12.4531 9.01295 9.01283 12.4532 4.7529 14.5194C3.75433 15.0038 2.6876 15.3771 1.50024 15.6648"
                        strokeWidth="3"
                        strokeLinecap="round"
                        stroke="currentColor"
                    />
                </svg>
            </div>
        </Squircle>
    );
}
