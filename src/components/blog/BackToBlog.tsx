import Link from "next/link";
import type { Route } from "next";
import { ArrowLeft } from "lucide-react";

export default function BackToBlog() {
    return (
        <Link 
            href={"/blog" as Route} 
            className="group inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black/15 dark:focus-visible:ring-white/20 rounded-md"
        >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
            Back to blog
        </Link>
    );
}
