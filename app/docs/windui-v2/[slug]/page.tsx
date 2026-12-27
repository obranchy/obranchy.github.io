import { Suspense } from "react";
import { notFound } from "next/navigation";
import { trees } from "../../trees";
import type { Metadata } from "next";

///
const projectName = "windui-v2";
///

const contentSlugs = trees[projectName].pages.filter(
    (entry) => !entry.startsWith("---"),
);

export function generateStaticParams() {
    return contentSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;

    if (!contentSlugs.includes(slug)) {
        return {};
    }

    const { metadata } = await import(`../${slug}.mdx`);

    return {
        title: metadata?.title,
        description: metadata?.description,
        ...(metadata?.image && {
            openGraph: {
                title: metadata.title,
                description: metadata.description,
                images: [metadata.image],
            },
            twitter: {
                card: "summary_large_image",
                title: metadata.title,
                description: metadata.description,
                images: [metadata.image],
            },
        }),
    };
}

async function DocContent({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    if (!contentSlugs.includes(slug)) {
        notFound();
    }

    const { default: Post } = await import(`../${slug}.mdx`);

    return <Post />;
}

export default function Page({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    return (
        <Suspense
            fallback={
                <div className="w-full h-full flex flex-row items-center justify-center text-lg font-medium tracking-tight">
                    Loading
                </div>
            }
        >
            <DocContent params={params} />
        </Suspense>
    );
}
