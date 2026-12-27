/* eslint-disable @next/next/no-img-element */
"use client";

import Navbar from "@/components/Navbar";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import features from "./features";
import previews from "./previews";

import { Drawer } from "vaul";

import Link from "next/link";

//import { Squircle } from "@squircle-js/react";
import Squircle from "@/components/Squircle";
import { Cat, X } from "lucide-react";
import { redirect } from "next/navigation";

import { ProgressiveBlur } from "@/components/ProgressiveBlur";

const Navigations = [
    {
        title: "Blog",
        href: "/blog",
    },
    {
        title: "Documentation",
        href: "/docs",
    },
];

export default function WindUIV2() {
    return (
        <Drawer.Root direction="right">
            <main className="pt-15.5 dark:bg-black flex flex-col items-center">
                <Navbar title="WindUI V2" />

                <Drawer.Portal>
                    <Drawer.Overlay className="fixed inset-0 bg-black/50 z-90" />
                    <Drawer.Content className="bg-background dark:bg-background2 h-full w-full sm:w-110 sm:rounded-l-full fixed bottom-0 right-0 outline-none border-none z-999 ">
                        <div className="flex flex-col w-full h-full items-center z-10 relative overflow-hidden sm:rounded-[calc(22px+16px-1px)]">
                            <div className="absolute w-1/2 right-0 h-full top-0 bg-background dark:bg-background2"></div>

                            <Squircle
                                //cornerSmoothing={0.6}
                                radius={22 + 18 - 2}
                                color="var(--card)"
                                className="flex flex-col items-center  w-full h-full left-0 top-0 absolute!"
                            ></Squircle>
                            <div className="flex flex-row items-start justify-start h-0 w-full">
                                <div className="flex flex-row items-center justify-between w-full px-4.5 h-[calc(44px+16px+16px)] z-50 relative">
                                    {/* <ProgressiveBlur
                                        blurAmount="12px"
                                        backgroundColor="var(--background2)"
                                        className="h-full!"
                                    /> */}

                                    <span className="sm:hidden text-[17px] font-medium text-foreground select-none z-10">
                                        Navigation
                                    </span>

                                    <Drawer.Trigger>
                                        <Button
                                            size="lg"
                                            isBorder={true}
                                            className="px-0! w-9"
                                            color="var(--secondary)"
                                            stretchOnDrag={true}
                                            scaleOnHold={1.2}
                                            brightnessOnHold={220}
                                        >
                                            <X className="size-5.5" />
                                        </Button>
                                    </Drawer.Trigger>
                                </div>
                            </div>

                            <div className="flex flex-col w-full px-4.5 pt-20.5 pb-4.5 gap-3 h-full! overflow-y-scroll z-10">
                                {Navigations.map((Navigation, Key) => (
                                    <Link
                                        key={Key}
                                        href={Navigation.href}
                                        className="flex flex-row items-center justify-start text-[20px] font-medium w-full hover:underline text-foreground2 hover:text-foreground transition-colors duration-150"
                                    >
                                        {Navigation.title}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </Drawer.Content>
                </Drawer.Portal>

                <section className="h-[calc(100vh-62px)] px-4.5 lg:px-[20%] flex flex-col items-start justify-center gap-4 w-full">
                    <div className="flex flex-col gap-1">
                        <span className="text-[36px] sm:text-[42px] tracking-tighter font-normal">
                            WindUI V2
                        </span>
                        <p className="text-[17px] sm:text-[22px] tracking-tighter ">
                            A completely reimagined UI Library
                        </p>
                        <p className="text-[15px] sm:text-[18px] tracking-tighter opacity-80">
                            Inspired by iOS 27
                        </p>
                    </div>

                    <div className="flex flex-row gap-2">
                        <Button
                            className="text-white"
                            color="var(--blue)"
                            href="/docs/windui-v2"
                        >
                            Documentation
                        </Button>
                        <Button
                            className=" bg-black/10"
                            color="var(--secondary)"
                            href="https://github.com/Footagesus/windui-v2"
                        >
                            Github
                        </Button>
                    </div>
                </section>
                <section className="h-auto p-4.5 lg:px-[20%] flex flex-col items-start justify-center gap-4.5 w-full bg-background2/75">
                    <h3>Features</h3>

                    {features.map((feature, key) => (
                        <div
                            key={key}
                            className="flex flex-row items-start justify-start w-full gap-2.5"
                        >
                            {/* icon */}

                            <div
                                //style={{ backgroundColor: feature.color }}
                                className="w-7! h-7! flex flex-row items-center justify-center rounded-[9px] relative"
                            >
                                <svg
                                    viewBox="0 0 28 28.1"
                                    fill="currentColor"
                                    xmlns="http://www.w3.org/2000/svg"
                                    style={{
                                        color: feature.color,
                                    }}
                                    className="absolute  top-0 left-0 w-full h-full "
                                >
                                    <path d="M0 14C0 9.3365 0 7.00475 0.84323 5.19644C1.73746 3.27876 3.27876 1.73746 5.19644 0.84323C7.00475 0 9.3365 0 14 0C18.6635 0 20.9953 0 22.8036 0.84323C24.7212 1.73746 26.2625 3.27876 27.1568 5.19644C28 7.00475 28 9.3365 28 14C28 18.6635 28 20.9953 27.1568 22.8036C26.2625 24.7212 24.7212 26.2625 22.8036 27.1568C20.9953 28 18.6635 28 14 28C9.3365 28 7.00475 28 5.19644 27.1568C3.27876 26.2625 1.73746 24.7212 0.84323 22.8036C0 20.9953 0 18.6635 0 14Z" />
                                </svg>

                                <div className="z-20 inset-0 flex flex-row items-center justify-center">
                                    {feature.icon}
                                </div>
                            </div>

                            {/*  */}

                            <div className="flex-1 flex flex-col gap-1 py-0.5">
                                <h4 className="font-medium!">
                                    {feature.title}
                                </h4>
                                <p>{feature.content}</p>
                            </div>
                        </div>
                    ))}
                </section>
                <section className="h-auto relative flex flex-col items-start justify-center -space-y-4.5 w-full">
                    <h3 className=" p-4.5 lg:px-[20%]">Preview</h3>

                    <div className="flex flex-row gap-4.5 overflow-x-scroll w-full p-4.5 lg:px-[20%]">
                        {previews.map((preview, Key) => (
                            <div
                                key={Key}
                                className="shrink-0 flex flex-col w-100"
                            >
                                <Squircle
                                    className="w-full h-full flex flex-row items-center justify-center text-lg font-medium text-foreground2"
                                    color="var(--background2)"
                                    radius={24}
                                    clip={true}
                                >
                                    {preview.image ? (
                                        <img
                                            src={preview.image}
                                            alt=""
                                            className="h-55 w-full lg:h-50 z-10 rounded-3xl object-cover"
                                        />
                                    ) : (
                                        <span>Soon</span>
                                    )}
                                </Squircle>
                                <div className="flex flex-row items-center justify-start px-3.5 py-3 font-medium text-[17px]">
                                    {preview.title}
                                </div>
                            </div>
                        ))}
                    </div>
                    <span className="pointer-events-none absolute top-0 left-0 h-full w-4.5 bg-linear-to-r from-background3 to-transparent z-20"></span>
                    <span className="pointer-events-none absolute top-0 right-0 h-full w-4.5 bg-linear-to-r to-background3 from-transparent z-20"></span>
                </section>
                <section className="h-auto  flex flex-col items-center justify-center -space-y-12 w-full bg-background2/75">
                    <h1 className="p-12! lg:px-[20%] text-center">
                        Try it right now!
                    </h1>

                    <div className="p-4 mt-6 mb-1 relative">
                        <Squircle clip={true} radius={24}>
                            <img
                                src="/wallpapers/baseplate.png"
                                alt="Background"
                                className="w-full lg:h-120 sm:h-100 h-60 object-cover"
                            />
                            <img
                                src="/window/preview.png"
                                alt="Window"
                                className="absolute top-1/2 left-1/2 -translate-1/2 h-full! object-cover"
                            />
                        </Squircle>
                    </div>
                    {/* <img
                        src="/previews/window-dark.png"
                        alt="Window"
                        className="w-full p-0 lg:px-[20%] hidden dark:block"
                    /> */}

                    <div className=" p-12 lg:px-[20%] flex flex-row items-center justify-center gap-2">
                        <Button
                            className="text-white"
                            color="var(--blue)"
                            href="/docs/windui-v2"
                        >
                            Documentation
                        </Button>
                        <Button
                            className=""
                            color="var(--secondary)"
                            href="https://github.com/Footagesus/windui-v2"
                        >
                            Github
                        </Button>
                    </div>
                </section>
                <Footer />
            </main>
        </Drawer.Root>
    );
}
