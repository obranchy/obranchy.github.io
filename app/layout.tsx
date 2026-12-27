import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const GeistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const GeistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const InterSans = Inter({
    variable: "--font-inter-sans",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://obranchy.github.io"),
    title: "Branchy",
    description: "a website for .ftgs' projects",
    icons: {
        icon: "/favicon.png",
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${InterSans.variable} ${GeistMono.variable} h-full antialiased`}
            data-theme="dark"
        >
            <body className="min-h-full flex flex-col h-full bg-background">
                {children}
            </body>
        </html>
    );
}
