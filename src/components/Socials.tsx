import {
    ArrowUpRight,
    BriefcaseBusiness,
    Camera,
    Cloud,
    GitBranch,
    MessageCircle,
    X,
} from "lucide-react";

const socials = [
    {
        name: "GitHub",
        url: "https://github.com/to4to",
        icon: GitBranch,
        hoverBg: "hover:bg-zinc-900 dark:hover:bg-zinc-100 hover:text-zinc-50 dark:hover:text-zinc-950 hover:border-black/15 dark:hover:border-white/20",
        iconBg: "bg-black/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300",
    },
    {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/to4to/",
        icon: BriefcaseBusiness,
        hoverBg: "hover:bg-zinc-900 dark:hover:bg-zinc-100 hover:text-zinc-50 dark:hover:text-zinc-950 hover:border-black/15 dark:hover:border-white/20",
        iconBg: "bg-black/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300",
    },
    {
        name: "X/Twitter",
        url: "https://x.com/im_to4to",
        icon: X,
        hoverBg: "hover:bg-zinc-900 dark:hover:bg-zinc-100 hover:text-zinc-50 dark:hover:text-zinc-950 hover:border-black/15 dark:hover:border-white/20",
        iconBg: "bg-black/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300",
    },
    {
        name: "Instagram",
        url: "https://instagram.com/im_to4to",
        icon: Camera,
        hoverBg: "hover:bg-zinc-900 dark:hover:bg-zinc-100 hover:text-zinc-50 dark:hover:text-zinc-950 hover:border-black/15 dark:hover:border-white/20",
        iconBg: "bg-black/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300",
    },
    {
        name: "Threads",
        url: "https://threads.net/@im_to4to",
        icon: MessageCircle,
        hoverBg: "hover:bg-zinc-900 dark:hover:bg-zinc-100 hover:text-zinc-50 dark:hover:text-zinc-950 hover:border-black/15 dark:hover:border-white/20",
        iconBg: "bg-black/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300",
    },
    {
        name: "Bluesky",
        url: "https://bsky.app/profile/imto4to.bsky.social",
        icon: Cloud,
        hoverBg: "hover:bg-zinc-900 dark:hover:bg-zinc-100 hover:text-zinc-50 dark:hover:text-zinc-950 hover:border-black/15 dark:hover:border-white/20",
        iconBg: "bg-black/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300",
    },
];

const Socials = () => {
    return (
        <section id="socials" className="scroll-mt-24 py-12 sm:py-16 reveal-on-scroll">
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-300">
                        Socials
                    </p>
                    <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                        Around the web.
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                        Professional profiles, public work, and places to connect.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {socials.map((social, index) => {
                        const Icon = social.icon;

                        return (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                referrerPolicy="no-referrer"
                                className={`group flex min-h-20 items-center justify-between rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] backdrop-blur-sm px-4 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-black/15 dark:focus-visible:ring-white/20 ${social.hoverBg} stagger-${index + 1}`}
                                aria-label={`${social.name} opens in a new tab`}
                                style={{ animationDelay: `var(--stagger-delay)` }}
                            >
                                <span className="flex items-center gap-3">
                                    <span className={`grid h-10 w-10 place-items-center rounded-lg ${social.iconBg} transition-all duration-300 group-hover:bg-black/[0.06] dark:group-hover:bg-white/[0.08] group-hover:text-inherit`}>
                                        <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                                    </span>
                                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-inherit transition-colors duration-300">
                                        {social.name}
                                    </span>
                                </span>
                                <ArrowUpRight
                                    className="h-4 w-4 text-zinc-500 dark:text-zinc-500 transition-all duration-300 group-hover:text-inherit group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Socials;
