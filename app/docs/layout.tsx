"use client";

import type { Metadata } from "next";
//import Navbar from "@/components/Navbar";
import { Drawer, Root } from "vaul";
import { Button } from "@/components/Button";
import { usePathname } from "next/navigation";
import { trees } from "./trees";
import { pageMeta } from "./_meta.generated";
import { ProgressiveBlur } from "@/components/ProgressiveBlur";
import { useLayoutEffect, useState } from "react";
import Squircle from "@/components/Squircle";
import Link from "next/link";

import projects from "./projects";

import { ChevronLeft, ChevronRight } from "lucide-react";

//
import Book from "@/components/icons/book";
import MacWindowOnRectangle from "@/components/icons/macwindow.on.rectangle";
import SidebarLeft from "@/components/icons/sidebar.left";
import Cube from "@/components/icons/cube";
import Image from "next/image";
import Island from "@/components/icons/island";
import KeyHorizontal from "@/components/icons/key.horizontal";
import ChevronDownCircle from "@/components/icons/chevron.down.circle";
import ButtonHorizontal from "@/components/icons/button.horizontal";
import Paintbrush from "@/components/icons/paintbrush";
import Tag from "@/components/icons/tag";
import SquareStack3dDownForward from "@/components/icons/square.stack.3d.down.forward";
import Rectangle3Group from "@/components/icons/rectangle.3.group";
import Photo from "@/components/icons/photo";
import CharacterCursorIbeam from "@/components/icons/character.cursor.ibeam";
import TextQuote from "@/components/icons/text.quote";
import TextSquareFilled from "@/components/icons/text.square.filled";
import FilemenuAndSelection from "@/components/icons/filemenu.and.selection";
import TextViewfinder from "@/components/icons/text.viewfinder";
import ProgressIndicator from "@/components/icons/progress.indicator";
import SliderHorizontal3 from "@/components/icons/slider.horizontal.3";
import RectangleCompressVertical from "@/components/icons/rectangle.compress.vertical";
import SquareGrid3x1BelowLineGrid1x2 from "@/components/icons/square.grid.3x1.below.line.grid.1x2";
import CheckmarkSquare from "@/components/icons/checkmark.square";
import Switch2 from "@/components/icons/switch.2";
import VialViewfinder from "@/components/icons/vial.viewfinder";
import Keyboard from "@/components/icons/keyboard";
import PaintBucketClassic from "@/components/icons/paint.bucket.classic";
import MacwindowStack from "@/components/icons/macwindow.stack";
import Bell from "@/components/icons/bell";
//

const pageIcons: Record<string, typeof MacWindowOnRectangle> = {
    book: Book,
    cube: Cube,
    key: KeyHorizontal,
    tag: Tag,
    island: Island,
    "mac-window": MacWindowOnRectangle,
    "sidebar-left": SidebarLeft,
    "chevron-down-circle": ChevronDownCircle,
    "button-horizontal": ButtonHorizontal,
    paintbrush: Paintbrush,
    "square-stack-3d-down-forward": SquareStack3dDownForward,
    "rectangle-3-group": Rectangle3Group,
    photo: Photo,
    "character-cursor-ibeam": CharacterCursorIbeam,
    "text-quote": TextQuote,
    "text-viewfinder": TextViewfinder,
    "text-square-filled": TextSquareFilled,
    "filemenu-and-selection": FilemenuAndSelection,
    "progress-indicator": ProgressIndicator,
    "slider-horizontal-3": SliderHorizontal3,
    "rectangle-compress-vertical": RectangleCompressVertical,
    "square-grid-3x1-below-line-grid-1x2": SquareGrid3x1BelowLineGrid1x2,
    "checkmark-square": CheckmarkSquare,
    "switch-2": Switch2,
    "vial-viewfinder": VialViewfinder,
    keyboard: Keyboard,
    "paint-bucket-classic": PaintBucketClassic,
    "macwindow-stack": MacwindowStack,
    bell: Bell,
};

const categorySeparator = /^---(.+)---$/;

function getCurrentCategory(pages: string[], currentPage: string) {
    const currentPageIndex = pages.indexOf(currentPage);

    if (currentPageIndex === -1) {
        return "";
    }

    for (let index = currentPageIndex; index >= 0; index--) {
        const match = pages[index].match(categorySeparator);

        if (match) {
            return match[1].trim();
        }
    }

    return "";
}

function DocsPageLink({
    href,
    page,
    pageName,
    title,
    Icon,
    onNavigate,
}: {
    href: string;
    page: string;
    pageName?: string;
    title: string;
    Icon?: typeof MacWindowOnRectangle;
    onNavigate: () => void;
}) {
    const [hovering, setHovering] = useState(false);

    return (
        <Link
            href={href}
            className={`relative h-9 flex flex-row items-center justify-center gap-2 px-2.75 ${hovering && "brightness-125"} transition-discrete duration-200`}
            onClick={onNavigate}
            onPointerEnter={() => setHovering(true)}
            onPointerLeave={() => setHovering(false)}
            style={{
                color:
                    pageName === undefined
                        ? page === "page"
                            ? "var(--tab-selected)"
                            : "var(--tab-default)"
                        : page === pageName
                          ? "var(--tab-selected)"
                          : "var(--tab-default)",
            }}
        >
            <Squircle
                className="absolute! top-0 left-0 w-full h-full transition-colors duration-200"
                color={
                    pageName === undefined
                        ? page === "page"
                            ? "var(--tertiary)"
                            : hovering
                              ? "#ffffff10"
                              : "#ffffff00"
                        : page === pageName
                          ? "var(--tertiary)"
                          : hovering
                            ? "#ffffff10"
                            : "#ffffff00"
                }
            />
            {Icon && (
                <Icon className="relative z-10 size-4 shrink-0 color-foreground" />
            )}
            <span className="w-full text-left z-10 text-[16px] font-medium px-0.5 tracking-tight">
                {title}
            </span>
        </Link>
    );
}

export default function DocsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const pathSegments = pathname.split("/").filter(Boolean);
    const projectName = pathSegments[1];
    const pageName = pathSegments[2];
    const base = "/" + pathSegments.slice(0, 2).join("/");

    const currentTree = trees[projectName];
    const meta = pageMeta[projectName]?.[pageName];
    const currentCategory = getCurrentCategory(
        currentTree?.pages ?? [],
        pageName ?? "page",
    );
    const navigablePages =
        currentTree?.pages.filter((page) => !categorySeparator.test(page)) ??
        [];
    const currentPageIndex = navigablePages.indexOf(pageName ?? "page");
    const previousPage =
        currentPageIndex > 0 ? navigablePages[currentPageIndex - 1] : undefined;
    const nextPage =
        currentPageIndex >= 0 && currentPageIndex < navigablePages.length - 1
            ? navigablePages[currentPageIndex + 1]
            : undefined;

    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [isSidebarReady, setSidebarReady] = useState(false);
    const [isSidebarRightOpen, setSidebarRightOpen] = useState(false);

    const isMainPage = projectName === undefined;

    const sidebarWidth = 80 * 4;

    useLayoutEffect(() => {
        const mobileViewport = window.matchMedia("(max-width: 767px)");
        const updateSidebarState = () =>
            setSidebarOpen(!mobileViewport.matches);

        updateSidebarState();
        setSidebarReady(true);
        mobileViewport.addEventListener("change", updateSidebarState);

        return () =>
            mobileViewport.removeEventListener("change", updateSidebarState);
    }, []);

    return isMainPage ? (
        <main className="flex flex-col h-full w-full items-center justify-center">
            <div className="flex flex-col items-center justify-center gap-3">
                <h1 className="text-center">Select</h1>

                {projects.map((project, key) => (
                    <Link key={key} href={project.href}>
                        <Squircle
                            radius={24}
                            className="flex flex-col items-start justify-start w-72 hover:brightness-125 transition-discrete duration-300 ease-in-out hover:cursor-pointer  select-none active:scale-95"
                            color="var(--background2)"
                        >
                            <Image
                                alt="Preview"
                                className="w-full"
                                src={project.img}
                            />

                            <div className="flex flex-row items-center justify-between w-full">
                                <div className="flex flex-col gap-1 p-4">
                                    <span className="text-xl font-medium">
                                        {project.title}
                                    </span>
                                    <span className="text-sm opacity-70">
                                        {project.desc}
                                    </span>
                                </div>

                                <ChevronRight className="mr-4 size-4 opacity-60" />
                            </div>
                        </Squircle>
                    </Link>
                ))}
            </div>
        </main>
    ) : (
        <main
            className="flex flex-row min-h-full w-full"
            data-sidebar-ready={isSidebarReady}
        >
            <span
                className="docs-sidebar-overlay fixed top-0 left-0 inset-0 bg-black/60 z-60 md:hidden transition-opacity duration-200 pointer-events-none"
                style={{
                    opacity: isSidebarOpen ? "1" : "0",
                    // pointerEvents: isSidebarOpen ? "inherit" : "none",
                }}
                onClick={() => setSidebarOpen(false)}
            ></span>
            {/* sidebar left */}
            <div
                className="docs-sidebar p-0 bg-black max-md:bg-background2 h-full fixed z-500 max-md:z-999! transition-transform duration-200 ease-in-out"
                style={{
                    width: `${sidebarWidth}px`,

                    translate: isSidebarOpen ? `0` : `-100%`,
                }}
            >
                {/* topbar */}
                <div className="absolute top-0 left-0 flex flex-row items-center justify-between w-full h-16 p-4.5 md:pr-0 z-50">
                    <ProgressiveBlur
                        backgroundColor="transparent"
                        className="h-full! bottom-0"
                        blurAmount="10px"
                    />

                    <span
                        className="text-lg font-medium text-foreground select-none z-50! px-1.5"
                        style={{ zIndex: "99999 !important" }}
                    >
                        {currentTree.name}
                    </span>

                    <div className="flex flex-row items-center justify-center md:hidden!">
                        <Button
                            size="none"
                            //isBorder={true}
                            className="px-0! w-9 h-9"
                            color="var(--secondary)"
                            stretchOnDrag={true}
                            scaleOnHold={1.2}
                            brightnessOnHold={220}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <svg
                                version="1.1"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 78.9779 79.0277"
                                className="size-3.5"
                            >
                                <g>
                                    <rect
                                        height="79.0277"
                                        opacity="0"
                                        width="78.9779"
                                        x="0"
                                        y="0"
                                    />
                                    <path
                                        d="M71.364 1.38837L1.28876 71.4636C-0.404595 73.1569-0.4544 76.0456 1.28876 77.739C3.03193 79.4323 5.9206 79.4323 7.61396 77.739L77.6892 7.66376C79.3825 5.9704 79.4323 3.08173 77.6892 1.38837C75.946-0.354791 73.1071-0.404595 71.364 1.38837ZM77.6892 71.4636L7.61396 1.38837C5.9206-0.354791 2.98212-0.404595 1.28876 1.38837C-0.404595 3.13154-0.404595 5.9704 1.28876 7.66376L71.364 77.739C73.0573 79.4323 75.9958 79.4821 77.6892 77.739C79.3825 75.9958 79.3825 73.1569 77.6892 71.4636Z"
                                        fill="currentColor"
                                    />
                                </g>
                            </svg>
                        </Button>
                    </div>
                    {/* <div
                            className="flex flex-row items-center justify-center transition-opacity duration-200"
                            style={{
                                opacity: isSidebarOpen ? "1" : "0",
                            }}
                        >
                            <Button
                                size="lg"
                                isBorder={true}
                                className="px-0! w-9 "
                                color="var(--secondary)"
                                stretchOnDrag={true}
                                scaleOnHold={1.2}
                                brightnessOnHold={220}
                                onClick={() => setSidebarOpen(!isSidebarOpen)}
                            >
                                <svg
                                    version="1.1"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 117.439 91.6904"
                                    className="size-5"
                                >
                                    <g>
                                        <rect
                                            height="91.6904"
                                            opacity="0"
                                            width="117.439"
                                            x="0"
                                            y="0"
                                        />
                                        <path
                                            d="M37.9512 85.2656L45.7705 85.2656L45.7705 6.57422L37.9512 6.57422ZM21.0176 91.6904L97.667 91.6904C110.218 91.6904 117.439 84.1201 117.439 70.6729L117.439 21.0674C117.439 7.62012 110.218 0 97.667 0L21.0176 0C7.62012 0 0 7.62012 0 21.0674L0 70.6729C0 84.1201 7.62012 91.6904 21.0176 91.6904ZM21.0674 83.6719C12.7998 83.6719 8.01855 78.9404 8.01855 70.6729L8.01855 21.0674C8.01855 12.7998 12.7998 8.01855 21.0674 8.01855L96.3721 8.01855C104.64 8.01855 109.421 12.7998 109.421 21.0674L109.421 70.6729C109.421 78.9404 104.64 83.6719 96.3721 83.6719ZM28.3887 26.5459C29.8828 26.5459 31.2275 25.2012 31.2275 23.7568C31.2275 22.2627 29.8828 20.9678 28.3887 20.9678L17.6807 20.9678C16.1865 20.9678 14.8916 22.2627 14.8916 23.7568C14.8916 25.2012 16.1865 26.5459 17.6807 26.5459ZM28.3887 39.4453C29.8828 39.4453 31.2275 38.1006 31.2275 36.6064C31.2275 35.1123 29.8828 33.8672 28.3887 33.8672L17.6807 33.8672C16.1865 33.8672 14.8916 35.1123 14.8916 36.6064C14.8916 38.1006 16.1865 39.4453 17.6807 39.4453ZM28.3887 52.2949C29.8828 52.2949 31.2275 51.0498 31.2275 49.5557C31.2275 48.0615 29.8828 46.7666 28.3887 46.7666L17.6807 46.7666C16.1865 46.7666 14.8916 48.0615 14.8916 49.5557C14.8916 51.0498 16.1865 52.2949 17.6807 52.2949Z"
                                            fill="currentColor"
                                        />
                                    </g>
                                </svg>
                            </Button>
                        </div> */}
                </div>

                <div className="overflow-y-scroll p-3.5 pt-16 h-full overscroll-contain">
                    <div className="flex flex-col ">
                        {currentTree?.pages.map((page, key) => {
                            const meta = pageMeta[projectName]?.[page];
                            const title = meta?.title ?? page;
                            const description = meta?.description ?? "";
                            const Icon = meta?.icon
                                ? pageIcons[meta.icon]
                                : undefined;

                            const match = title.match(/---([\s\S]*?)---/);
                            const extractedText = match ? match[1].trim() : "";

                            return meta ? (
                                <DocsPageLink
                                    key={key}
                                    href={`${base}/${page === "page" ? "" : page}`}
                                    page={page}
                                    pageName={pageName}
                                    title={title}
                                    Icon={Icon}
                                    onNavigate={() => {
                                        if (
                                            window.matchMedia(
                                                "(max-width: 767px)",
                                            ).matches
                                        ) {
                                            setSidebarOpen(false);
                                        }
                                    }}
                                />
                            ) : (
                                <span
                                    key={key}
                                    className="px-2.5 font-semibold text-sm py-2 pt-4"
                                >
                                    {extractedText}
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>
            {/*  */}
            <div
                className="flex-1 flex flex-col w-full! min-h-full h-auto items-start relative pt-18 p-4.5 max-md:ml-0! max-xl:mr-0! gap-4 ease-in-out"
                style={{
                    marginLeft: isSidebarOpen ? `${sidebarWidth}px` : `0px`,
                    marginRight: isSidebarRightOpen
                        ? `${sidebarWidth}px`
                        : `0px`,
                    transition: isSidebarReady
                        ? "margin-left 0.2s, margin-right 0.2s"
                        : "",
                }}
            >
                {/* topbar */}
                <div
                    className="fixed top-0 right-0 flex flex-row items-center w-full h-16  z-50 max-md:pl-0! max-lg:pr-0! ease-in-out"
                    style={{
                        paddingLeft: isSidebarOpen
                            ? `${sidebarWidth}px`
                            : `0px`,
                        paddingRight: isSidebarRightOpen
                            ? `${sidebarWidth}px`
                            : `0px`,
                        transition: isSidebarReady
                            ? "padding-left 0.2s, padding-right 0.2s"
                            : "",
                    }}
                >
                    <ProgressiveBlur
                        backgroundColor="var(--background)"
                        className={`h-full! w-full! bottom-0 z-10`}
                        blurAmount="10px"
                    />
                    <div className="w-full! h-full! relative flex flex-row items-center justify-between max-md:pl-4.5! max-lg:pr-4.5!">
                        <div
                            className="docs-sidebar-toggle flex flex-row items-center justify-start transition-transform duration-200 ease-in-out absolute z-90 max-md:translate-0! md:hidden"
                            style={{
                                //opacity: isSidebarOpen ? "0" : "1",
                                translate: isSidebarOpen ? "-100%" : "0",
                            }}
                        >
                            <Button
                                size="none"
                                // isBorder={true}
                                className="px-0! w-9 h-9"
                                color="var(--secondary)"
                                stretchOnDrag={true}
                                scaleOnHold={1.2}
                                brightnessOnHold={220}
                                onClick={() => setSidebarOpen(!isSidebarOpen)}
                            >
                                <svg
                                    version="1.1"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 117.439 91.6904"
                                    className="size-5"
                                >
                                    <g>
                                        <rect
                                            height="91.6904"
                                            opacity="0"
                                            width="117.439"
                                            x="0"
                                            y="0"
                                        />
                                        <path
                                            d="M37.9512 85.2656L45.7705 85.2656L45.7705 6.57422L37.9512 6.57422ZM21.0176 91.6904L97.667 91.6904C110.218 91.6904 117.439 84.1201 117.439 70.6729L117.439 21.0674C117.439 7.62012 110.218 0 97.667 0L21.0176 0C7.62012 0 0 7.62012 0 21.0674L0 70.6729C0 84.1201 7.62012 91.6904 21.0176 91.6904ZM21.0674 83.6719C12.7998 83.6719 8.01855 78.9404 8.01855 70.6729L8.01855 21.0674C8.01855 12.7998 12.7998 8.01855 21.0674 8.01855L96.3721 8.01855C104.64 8.01855 109.421 12.7998 109.421 21.0674L109.421 70.6729C109.421 78.9404 104.64 83.6719 96.3721 83.6719ZM28.3887 26.5459C29.8828 26.5459 31.2275 25.2012 31.2275 23.7568C31.2275 22.2627 29.8828 20.9678 28.3887 20.9678L17.6807 20.9678C16.1865 20.9678 14.8916 22.2627 14.8916 23.7568C14.8916 25.2012 16.1865 26.5459 17.6807 26.5459ZM28.3887 39.4453C29.8828 39.4453 31.2275 38.1006 31.2275 36.6064C31.2275 35.1123 29.8828 33.8672 28.3887 33.8672L17.6807 33.8672C16.1865 33.8672 14.8916 35.1123 14.8916 36.6064C14.8916 38.1006 16.1865 39.4453 17.6807 39.4453ZM28.3887 52.2949C29.8828 52.2949 31.2275 51.0498 31.2275 49.5557C31.2275 48.0615 29.8828 46.7666 28.3887 46.7666L17.6807 46.7666C16.1865 46.7666 14.8916 48.0615 14.8916 49.5557C14.8916 51.0498 16.1865 52.2949 17.6807 52.2949Z"
                                            fill="currentColor"
                                        />
                                    </g>
                                </svg>
                            </Button>
                        </div>

                        <div
                            className="docs-sidebar-toggle flex flex-row items-center justify-start transition-transform duration-200 ease-in-out absolute right-0 z-90 lg:hidden max-lg:hidden"
                            style={{
                                //opacity: isSidebarOpen ? "0" : "1",
                                translate: isSidebarRightOpen ? "100%" : "0",
                            }}
                        >
                            <Button
                                size="lg"
                                isBorder={true}
                                className="px-0! w-9 "
                                color="var(--secondary)"
                                stretchOnDrag={true}
                                scaleOnHold={1.2}
                                brightnessOnHold={220}
                                onClick={() =>
                                    setSidebarRightOpen(!isSidebarRightOpen)
                                }
                            >
                                <svg
                                    version="1.1"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 117.439 91.6904"
                                    className="size-5"
                                >
                                    <g>
                                        <rect
                                            height="91.6904"
                                            opacity="0"
                                            width="117.439"
                                            x="0"
                                            y="0"
                                        />
                                        <path
                                            d="M71.8184 85.2656L79.6377 85.2656L79.6377 6.57422L71.8184 6.57422ZM21.0176 91.6904L97.667 91.6904C110.218 91.6904 117.439 84.1201 117.439 70.6729L117.439 21.0674C117.439 7.62012 110.218 0 97.667 0L21.0176 0C7.62012 0 0 7.62012 0 21.0674L0 70.6729C0 84.1201 7.62012 91.6904 21.0176 91.6904ZM21.0674 83.6719C12.7998 83.6719 8.01855 78.9404 8.01855 70.6729L8.01855 21.0674C8.01855 12.7998 12.7998 8.01855 21.0674 8.01855L96.3721 8.01855C104.64 8.01855 109.421 12.7998 109.421 21.0674L109.421 70.6729C109.421 78.9404 104.64 83.6719 96.3721 83.6719ZM89.2002 26.5459L99.8584 26.5459C101.402 26.5459 102.697 25.2012 102.697 23.7568C102.697 22.2627 101.402 20.9678 99.8584 20.9678L89.2002 20.9678C87.7061 20.9678 86.3613 22.2627 86.3613 23.7568C86.3613 25.2012 87.7061 26.5459 89.2002 26.5459ZM89.2002 39.4453L99.8584 39.4453C101.402 39.4453 102.697 38.1006 102.697 36.6064C102.697 35.1123 101.402 33.8672 99.8584 33.8672L89.2002 33.8672C87.7061 33.8672 86.3613 35.1123 86.3613 36.6064C86.3613 38.1006 87.7061 39.4453 89.2002 39.4453ZM89.2002 52.2949L99.8584 52.2949C101.402 52.2949 102.697 51.0498 102.697 49.5557C102.697 48.0615 101.402 46.7666 99.8584 46.7666L89.2002 46.7666C87.7061 46.7666 86.3613 48.0615 86.3613 49.5557C86.3613 51.0498 87.7061 52.2949 89.2002 52.2949Z"
                                            fill="white"
                                            fillOpacity="0.85"
                                        />
                                    </g>
                                </svg>
                            </Button>
                        </div>

                        <div
                            className=" text-[20px] max-sm:text-[18px] font-semibold text-foreground z-10 w-full h-full absolute top-0 left-0 flex flex-row items-center justify-start px-4.5 max-md:pl-17.5 gap-3"
                            // style={{
                            //     paddingInline: isSidebarOpen
                            //         ? "19px"
                            //         : `${36 + 19 + 16}px`,
                            // }}
                        >
                            {currentCategory && (
                                <>
                                    <span className="text-typo-secondary">
                                        {currentCategory}
                                    </span>
                                    <span className="text-typo-tertiary">
                                        /
                                    </span>
                                </>
                            )}
                            <span>
                                {meta?.title ??
                                    pageName ??
                                    projectName ??
                                    "Documentation"}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-1 w-full min-h-full text-wrap! absolute top-0 left-0 p-4.5  pt-16">
                    <div id="docs-layout" className="flex flex-col gap-1">
                        {children}
                    </div>

                    <div className="w-full flex flex-row items-center justify-between pt-4.5">
                        {previousPage ? (
                            <Button
                                color="var(--background2)"
                                size="sm"
                                className="h-10 text-[17px] font-semibold"
                                href={`../${previousPage}`}
                            >
                                <ChevronLeft className="size-5" />
                                <span className="pr-1">
                                    {
                                        pageMeta[projectName]?.[previousPage]
                                            .title
                                    }
                                </span>
                            </Button>
                        ) : (
                            <div></div>
                        )}
                        {nextPage ? (
                            <Button
                                color="var(--background2)"
                                size="sm"
                                className="h-10 text-[17px] font-semibold"
                                href={`../${nextPage}`}
                            >
                                <span className="pl-1">
                                    {pageMeta[projectName]?.[nextPage].title}
                                </span>
                                <ChevronRight className="size-5" />
                            </Button>
                        ) : (
                            <div></div>
                        )}
                    </div>
                </div>
            </div>
            {/* sidebar right */}
            <div
                className="docs-sidebar p-0 bg-background h-screen fixed right-0 z-50 max-xl:hidden transition-transform duration-200 ease-in-out"
                style={{
                    width: `${sidebarWidth}px`,

                    translate: isSidebarRightOpen ? `0` : `100%`,
                }}
            >
                {/* topbar */}
                <div className="absolute top-0 left-0 flex flex-row items-center justify-between w-full h-16 p-4.5 md:pl-0 z-50">
                    <ProgressiveBlur
                        backgroundColor="var(--background)"
                        className="h-full! bottom-0"
                        blurAmount="10px"
                    />

                    <span className="text-[20px] font-semibold text-foreground select-none z-50">
                        On this page
                    </span>
                </div>
            </div>
        </main>
    );
}
