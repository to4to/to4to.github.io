import { Blocks, Compass, Gauge, ShieldCheck } from "lucide-react";

const capabilities = [
    {
        title: "Product Engineering",
        description: "Designing features around real workflows, clear states, and predictable behavior.",
        icon: Blocks,
        accent: "from-white/[0.05] to-white/[0.02]",
        iconColor: "text-zinc-600 dark:text-zinc-300",
        iconBg: "bg-gradient-to-br from-white/10 to-white/5",
    },
    {
        title: "Systems Thinking",
        description: "Choosing simple boundaries, explicit data flow, and code that stays easy to change.",
        icon: Compass,
        accent: "from-white/[0.05] to-white/[0.02]",
        iconColor: "text-zinc-600 dark:text-zinc-300",
        iconBg: "bg-gradient-to-br from-white/10 to-white/5",
    },
    {
        title: "Reliability",
        description: "Reducing surprises with careful defaults, accessible interfaces, and steady iteration.",
        icon: ShieldCheck,
        accent: "from-white/[0.05] to-white/[0.02]",
        iconColor: "text-zinc-600 dark:text-zinc-300",
        iconBg: "bg-gradient-to-br from-white/10 to-white/5",
    },
    {
        title: "Performance",
        description: "Keeping pages responsive, focused, and practical across the devices people actually use.",
        icon: Gauge,
        accent: "from-white/[0.05] to-white/[0.02]",
        iconColor: "text-zinc-600 dark:text-zinc-300",
        iconBg: "bg-gradient-to-br from-white/10 to-white/5",
    },
];

const About = () => {
    return (
        <section id="about" className="scroll-mt-24 py-12 sm:py-16 reveal-on-scroll">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
                <div className="lg:sticky lg:top-28">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-300">
                        About
                    </p>
                    <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                        Clear software for messy real-world work.
                    </h2>
                    <p className="mt-5 max-w-xl text-base leading-8 text-zinc-600 dark:text-zinc-400">
                        I build professional products with a preference for readable code,
                        durable structure, and interfaces that make the next action obvious.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {capabilities.map((capability, index) => {
                        const Icon = capability.icon;

                        return (
                            <article
                                key={capability.title}
                                className={`group card-hover icon-pulse-hover rounded-xl border border-black/10 dark:border-white/10 bg-gradient-to-br ${capability.accent} p-5 sm:p-6 relative overflow-hidden stagger-${index + 1}`}
                                style={{ animationDelay: `var(--stagger-delay)` }}
                            >
                                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-black/[0.04] dark:bg-white/[0.06] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                                <div className="relative flex items-center gap-3">
                                    <span className={`icon-pulse-target grid h-10 w-10 place-items-center rounded-lg ${capability.iconBg} ${capability.iconColor} shadow-sm`}>
                                        <Icon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                                        {capability.title}
                                    </h3>
                                </div>
                                <p className="relative mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                                    {capability.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default About;
