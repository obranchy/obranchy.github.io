import Link from "next/link";

type Tree = { pages: string[] };
const SEPARATOR_RE = /^---(.+)---$/;

function slugToTitle(slug: string) {
    return slug
        .split(/[-_]/)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
}

export function DocsSectionLayout({
    tree,
    basePath,
    children,
}: {
    tree: Tree;
    basePath: string;
    children: React.ReactNode;
}) {
    return (
        <div style={{ display: "flex" }}>
            <aside style={{ width: 250, padding: 16 }}>
                <nav>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                        {tree.pages.map((entry, i) => {
                            const m = entry.match(SEPARATOR_RE);
                            if (m) {
                                return (
                                    <li
                                        key={`s-${i}`}
                                        style={{
                                            marginTop: 16,
                                            fontWeight: 600,
                                        }}
                                    >
                                        {m[1].trim()}
                                    </li>
                                );
                            }
                            return (
                                <li key={entry} style={{ paddingLeft: 12 }}>
                                    <Link href={`${basePath}/${entry}`}>
                                        {slugToTitle(entry)}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </aside>
            <main style={{ flex: 1, padding: 16 }}>{children}</main>
        </div>
    );
}
