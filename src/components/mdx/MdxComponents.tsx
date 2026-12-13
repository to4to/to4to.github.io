import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export const MdxComponents: MDXComponents = {
    h1: ({ children }) => (
        <h1 className="mt-8 mb-4 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            {children}
        </h1>
    ),
    h2: ({ children }) => (
        <h2 className="mt-10 mb-4 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
            {children}
        </h2>
    ),
    h3: ({ children }) => (
        <h3 className="mt-8 mb-3 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-2xl">
            {children}
        </h3>
    ),
    p: ({ children }) => (
        <p className="mb-5 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            {children}
        </p>
    ),
    a: ({ href, children }) => {
        const isInternal = href && href.startsWith("/");
        if (isInternal) {
            return (
                <Link href={href} className="font-semibold text-zinc-600 dark:text-zinc-300 underline decoration-zinc-600 underline-offset-4 hover:decoration-zinc-400 transition-colors">
                    {children}
                </Link>
            );
        }
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-zinc-600 dark:text-zinc-300 underline decoration-zinc-600 underline-offset-4 hover:decoration-zinc-400 transition-colors"
            >
                {children}
            </a>
        );
    },
    ul: ({ children }) => (
        <ul className="mb-5 list-inside list-disc space-y-2 text-zinc-600 dark:text-zinc-300">
            {children}
        </ul>
    ),
    ol: ({ children }) => (
        <ol className="mb-5 list-inside list-decimal space-y-2 text-zinc-600 dark:text-zinc-300">
            {children}
        </ol>
    ),
    li: ({ children }) => (
        <li className="leading-7">{children}</li>
    ),
    blockquote: ({ children }) => (
        <blockquote className="my-6 border-l-4 border-black/10 dark:border-white/10 pl-4 italic text-zinc-600 dark:text-zinc-400">
            {children}
        </blockquote>
    ),
    code: ({ children, className }) => {
        // inline code vs block code
        const isInline = !className;
        if (isInline) {
            return (
                <code className="rounded-md bg-black/[0.06] dark:bg-white/[0.08] px-1.5 py-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {children}
                </code>
            );
        }
        return (
            <code className={className}>
                {children}
            </code>
        );
    },
    pre: ({ children }) => (
        <div className="relative my-6 overflow-hidden rounded-xl bg-slate-950 shadow-xl shadow-black/10 dark:shadow-black/30">
            <div className="flex items-center gap-2 border-b border-black/10 dark:border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-400" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" aria-hidden="true" />
            </div>
            <pre className="overflow-x-auto p-4 text-sm leading-6 text-zinc-900 dark:text-zinc-50">
                {children}
            </pre>
        </div>
    ),
    hr: () => <hr className="my-10 border-black/10 dark:border-white/10" />,
    img: (props) => (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
            {...props}
            alt={props.alt || ""}
            className="rounded-xl border border-black/10 dark:border-white/10 shadow-sm my-8 h-auto w-full"
        />
    ),
    table: ({ children }) => (
        <div className="my-8 w-full overflow-y-auto">
            <table className="w-full text-left text-sm text-zinc-600 dark:text-zinc-400">
                {children}
            </table>
        </div>
    ),
    th: ({ children }) => (
        <th className="border-b border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.05] px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-100">
            {children}
        </th>
    ),
    td: ({ children }) => (
        <td className="border-b border-black/8 dark:border-white/8 px-4 py-3">
            {children}
        </td>
    ),
};
