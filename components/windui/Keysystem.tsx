/* eslint-disable @next/next/no-img-element */
import Squircle from "../Squircle";
import { Button } from "../Button";
import { Image } from "../Image";
import { X } from "lucide-react";
import SolarNotebookMinimalisticBold from "../icons/SolarNotebookMinimalisticBold";
import { SolarKeyBold } from "../icons/SolarKeyBold";

export default function Keysystem() {
    return (
        <Squircle
            radius={14}
            color="#0e0e0e"
            className="w-64 h-38 xl:scale-125 2xl:scale-180 md:scale-150 scale-100 flex flex-row items-center justify-center -space-x-1"
        >
            <div className="flex-1 h-full p-1">
                <Squircle
                    radius={10}
                    clip={true}
                    className="h-full w-full"
                    color="transparent"
                >
                    <img
                        src="/wallpapers/anna-9tOzek0zP-w-unsplash.jpg"
                        alt=""
                        className="w-full object-cover"
                    />
                </Squircle>
            </div>
            <div className="flex-1 h-full flex flex-col items-center">
                <div className="p-1.25 pl-2 w-full h-7 flex flex-row items-center justify-end">
                    <div className="flex flex-row items-center justify-start flex-1 gap-1.5">
                        <SolarNotebookMinimalisticBold className="size-3.5 text-red" />

                        <div className="flex flex-col items-start justify-center gap-0 -space-y-0.25">
                            <span className="text-[7px] font-semibold">
                                WindUI V2
                            </span>
                            <span className="text-[5px] font-medium text-foreground2">
                                Key system
                            </span>
                        </div>
                    </div>
                    <div className="w-auto flex flex-row gap-1">
                        <Button
                            size="none"
                            //isBorder={true}
                            className="px-0! h-4.5 w-4.5"
                            color="var(--secondary)"
                            stretchOnDrag={true}
                            scaleOnHold={1.2}
                            brightnessOnHold={220}
                        >
                            <X className="size-2.5" />
                        </Button>
                    </div>
                </div>
                <div className="flex-1 w-full px-2 text-[7px] font-medium text-foreground opacity-80">
                    Note
                </div>
                <div className="w-full flex flex-col -space-y-1.5">
                    <div className="w-full flex flex-row items-center justify-between p-1.5 h-7 text-[7px] font-medium">
                        <Squircle
                            className="h-4 w-full flex flex-row items-center justify-start px-1"
                            color="var(--tertiary)"
                        >
                            <SolarKeyBold className="size-2 text-foreground2" />
                            <input
                                className="rounded-full hover:outline-none focus:outline-none focus:ring-0 pl-1 placeholder:text-foreground/70"
                                placeholder="Enter key..."
                            />
                        </Squircle>
                    </div>
                    <div className="w-full flex flex-row items-center justify-between p-1.5 h-7 text-[7px] font-medium">
                        <Button
                            color="var(--tertiary)"
                            className="h-full px-0"
                            size="xs"
                        >
                            Get key
                        </Button>
                        <Button
                            color="var(--red)"
                            className="h-full px-0"
                            size="xs"
                        >
                            Continue
                        </Button>
                    </div>
                </div>
            </div>
        </Squircle>
    );
}
