import { ArrowUpRight, CheckCircle2, Code2, GitPullRequestArrow, Sparkles } from "lucide-react";
import Link from "next/link";

const metrics = [
    { label: "Role", value: "GenAI × SRE" },
    { label: "Focus", value: "Reliable systems" },
    { label: "Approach", value: "AI to production" },
];

const practices = [
    "Practical architecture",
    "Readable implementation",
    "Careful product polish",
];

const Hero = () => {
    return (
        <section className="relative grid min-h-[calc(100dvh-8.5rem)] gap-10 py-8 sm:py-12 lg:grid-cols-[1.04fr_0.96fr] lg:items-center overflow-hidden">
            {/* Animated background orbs */}
            <div className="hero-orb hero-orb-1" aria-hidden="true" />
            <div className="hero-orb hero-orb-2" aria-hidden="true" />
            <div className="hero-orb hero-orb-3" aria-hidden="true" />

            <div className="relative max-w-3xl">
                <div className="hero-stagger-2 inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] backdrop-blur-sm px-3.5 py-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300 shadow-sm">
                    <Sparkles className="h-4 w-4 text-zinc-600 dark:text-zinc-300" aria-hidden="true" />
                    Calm systems. Reliable software.
                </div>

                <h1 className="hero-stagger-3 mt-7 text-5xl font-semibold leading-[0.95] tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-7xl lg:text-8xl">
                    <span className="inline-block">Himanshu</span>{" "}
                    <span className="inline-block">Kumar</span>{" "}
                    <span className="inline-block bg-gradient-to-r from-zinc-900 dark:from-white via-zinc-500 dark:via-zinc-400 to-zinc-900 dark:to-white bg-clip-text text-transparent">Singh</span>
                </h1>

                <p className="hero-stagger-4 mt-7 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400 sm:text-xl">
                    I keep systems reliable — CI/CD, containers, observability — and take
                    GenAI from prototype to dependable production.
                </p>

                <div className="hero-stagger-5 mt-9 flex flex-col gap-3 sm:flex-row">
                    <Link
                        href="/#contact"
                        className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 dark:bg-zinc-50 px-6 py-3.5 text-sm font-semibold text-zinc-50 dark:text-zinc-950 shadow-lg shadow-black/10 dark:shadow-black/40 transition hover:-translate-y-0.5 hover:bg-zinc-800 dark:hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/20 dark:focus-visible:ring-white/25"
                    >
                        Start a conversation
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                        href="https://github.com/to4to"
                        target="_blank"
                        rel="noopener noreferrer"
                        referrerPolicy="no-referrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.05] backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm transition hover:-translate-y-0.5 hover:border-black/15 dark:hover:border-white/15 hover:bg-black/[0.06] dark:hover:bg-white/[0.08] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-black/15 dark:focus-visible:ring-white/20"
                    >
                        View GitHub
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                </div>

                <dl className="hero-stagger-6 mt-10 grid max-w-2xl grid-cols-3 overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] backdrop-blur-sm">
                    {metrics.map((metric, index) => (
                        <div
                            key={metric.label}
                            className={`py-4 px-4 ${index > 0 ? "border-l border-black/10 dark:border-white/10" : ""}`}
                        >
                            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500">
                                {metric.label}
                            </dt>
                            <dd className="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-50 sm:text-base">
                                {metric.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="relative hero-stagger-6">
                <div className="absolute -left-4 top-8 hidden h-24 w-24 border-l border-t border-black/10 dark:border-white/10 rounded-tl-xl lg:block" aria-hidden="true" />
                <div className="overflow-hidden rounded-xl glass-card-dark shadow-2xl shadow-black/50">
                    <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                        <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/80" aria-hidden="true" />
                            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300/80" aria-hidden="true" />
                            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300/80" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-medium text-white/40">to4to.dev</span>
                        <span className="terminal-cursor" aria-hidden="true" />
                    </div>

                    <div className="grid gap-0 sm:grid-cols-[1fr_0.72fr]">
                        <div className="p-5 sm:p-6">
                            <div className="flex items-center gap-3">
                                <span className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-to-br from-zinc-200 to-zinc-400 text-zinc-900 shadow-lg shadow-black/40">
                                    <Code2 className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-sm font-semibold">Current signal</p>
                                    <p className="text-xs text-white/40">Reliable interfaces, steady delivery</p>
                                </div>
                            </div>

                            <div className="mt-8 space-y-3">
                                {practices.map((practice, index) => (
                                    <div
                                        key={practice}
                                        className="flex items-center gap-3 rounded-lg border border-white/8 bg-white/[0.03] px-3 py-3 transition-colors hover:bg-white/[0.06] hover:border-white/12"
                                        style={{ animationDelay: `${1 + index * 0.12}s` }}
                                    >
                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-zinc-300" aria-hidden="true" />
                                        <span className="text-sm text-white/75">{practice}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-white/8 bg-white/[0.03] p-5 sm:border-l sm:border-t-0 sm:p-6 relative overflow-hidden">
                            <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-white/5 blur-2xl" aria-hidden="true" />
                            <GitPullRequestArrow className="relative h-8 w-8 text-zinc-200" aria-hidden="true" />
                            <p className="relative mt-7 text-3xl font-semibold tracking-tight bg-gradient-to-br from-white to-white/70 bg-clip-text text-transparent">clean</p>
                            <p className="relative mt-2 text-sm leading-6 text-white/50">
                                Systems that can be read, changed, and trusted after launch.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
