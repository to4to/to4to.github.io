import { Braces, Layers3, ShieldCheck } from "lucide-react";

const work = [
    {
        title: "Web apps",
        description: "Clean interfaces and practical user flows built with modern technologies and a focus on user experience.",
        icon: Layers3,
        gradient: "from-zinc-200 to-zinc-400",
        glowColor: "shadow-black/10 dark:shadow-black/40",
        bgAccent: "from-white/[0.05] to-white/[0.02]",
    },
    {
        title: "Reliable systems",
        description: "Maintainable code with clear boundaries, explicit data flow, and tested edge cases.",
        icon: ShieldCheck,
        gradient: "from-zinc-300 to-zinc-400",
        glowColor: "shadow-black/10 dark:shadow-black/40",
        bgAccent: "from-white/[0.05] to-white/[0.02]",
    },
    {
        title: "Developer tooling",
        description: "Small tools and improvements that reduce friction and let teams ship with more confidence.",
        icon: Braces,
        gradient: "from-zinc-300 to-zinc-400",
        glowColor: "shadow-black/10 dark:shadow-black/40",
        bgAccent: "from-white/[0.05] to-white/[0.02]",
    },
];

const Work = () => {
    return (
        <section id="work" className="scroll-mt-24 py-12 sm:py-16 reveal-on-scroll">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-300">
                        Work
                    </p>
                    <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                        What I build.
                    </h2>
                </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
                {work.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <article
                            key={item.title}
                            className={`group card-hover gradient-border-accent rounded-xl border border-black/10 dark:border-white/10 bg-gradient-to-br ${item.bgAccent} p-6 sm:p-7 relative overflow-hidden`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Background glow on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />

                            <span className={`relative grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-lg ${item.glowColor} transition-transform duration-300 group-hover:scale-110`}>
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <h3 className="relative mt-8 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                                {item.title}
                            </h3>
                            <p className="relative mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                                {item.description}
                            </p>
                            <div className="relative mt-5 flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-500 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                                <span className={`h-1 w-6 rounded-full bg-gradient-to-r ${item.gradient} opacity-40 group-hover:opacity-100 group-hover:w-10 transition-all duration-300`} aria-hidden="true" />
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
};

export default Work;
