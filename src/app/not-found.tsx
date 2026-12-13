import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <main className="relative mx-auto grid min-h-dvh w-full max-w-3xl place-items-center px-5 py-14 overflow-hidden">
            {/* Background orbs */}
            <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-black/5 dark:bg-white/5 blur-3xl" aria-hidden="true" />
            <div className="absolute bottom-1/3 right-1/4 h-48 w-48 rounded-full bg-black/5 dark:bg-white/5 blur-3xl" aria-hidden="true" />

            <section className="relative text-center">
                <p
                    className="glitch-text text-8xl font-bold tracking-tight text-zinc-600 dark:text-zinc-300 sm:text-9xl"
                    data-text="404"
                    aria-label="404 error"
                >
                    404
                </p>
                <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
                    Page not found
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    The page you are looking for does not exist or has been moved.
                </p>
                <Link
                    href="/"
                    className="mt-8 inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] backdrop-blur-sm px-5 py-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-black/15 dark:hover:border-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/15 dark:focus-visible:ring-white/20"
                >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Return home
                </Link>
            </section>
        </main>
    );
}
