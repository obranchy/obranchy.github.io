"use client";

import Navbar from "@/components/Navbar";
import { Drawer } from "vaul";
import { Button } from "@/components/Button";
import { ChevronLeft } from "lucide-react";

export default function BlogPage() {
    return (
        <div className="w-full h-full flex flex-row items-center justify-center text-center">
            {/* <Navbar title="Blog" /> */}

            <nav className="absolute p-4.5 h-18 flex flex-row items-center justify-between top-0 left-0 w-full">
                <Button
                    size="lg"
                    isBorder={true}
                    className="px-0! w-9 "
                    color="var(--secondary)"
                    stretchOnDrag={true}
                    scaleOnHold={1.2}
                    brightnessOnHold={220}
                    href="/"
                >
                    <ChevronLeft className="size-6 -translate-x-px" />
                </Button>
            </nav>
            <h1>Soon</h1>
        </div>
    );
}
