import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
    /* config options here */
    experimental: {
        agentFeedback: true,
    },
    output: "export",

    trailingSlash: true,
    images: {
        unoptimized: true,
    },
    allowedDevOrigins: ["192.168.1.6", "10.233.104.227"],
    pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
