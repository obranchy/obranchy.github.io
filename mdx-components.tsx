import type { MDXComponents } from "mdx/types";
import Code from "./components/Code";

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        // h1: ({ children }) => <h1 style={{ color: 'blue' }}>{children}</h1>,
        pre: ({ children }) => <Code src={children}></Code>,
        brr: () => <span className="w-full h-4!"></span>,

        ...components,
    };
}
