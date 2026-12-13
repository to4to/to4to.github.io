import { ArrowUp } from "lucide-react";
import Link from "next/link";

const footerLinks = [
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/#about" },
    { label: "Work", href: "/#work" },
    { label: "Socials", href: "/#socials" },
    { label: "Contact", href: "/#contact" },
];

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="py-8">
            {/* Gradient divider */}
            <div className="section-divider mb-8" aria-hidden="true" />

            <div className="flex flex-col gap-5 text-xs text-zinc-600 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
                <p>© {year} Himanshu Kumar Singh</p>

                <div className="flex items-center gap-6">
                    <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        {footerLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="font-medium text-zinc-600 dark:text-zinc-400 transition-colors duration-200 hover:text-zinc-900 dark:hover:text-zinc-50 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-slate-950 after:transition-all after:duration-300 hover:after:w-full"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <Link
                        href="/"
                        className="group flex items-center gap-1.5 rounded-lg border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] px-3 py-2 text-xs font-semibold text-zinc-600 dark:text-zinc-400 transition-all duration-300 hover:text-zinc-900 dark:hover:text-zinc-50 hover:border-black/15 dark:hover:border-white/15 hover:bg-black/[0.06] dark:hover:bg-white/[0.08] hover:shadow-sm"
                        aria-label="Back to top"
                    >
                        <ArrowUp className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                        Top
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
