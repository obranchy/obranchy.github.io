import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "WindUI V2",
    description: "A completely reimagined UI library.",
    icons: {
        icon: "/favicon.png",
    },
};

export default function WindUILayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
