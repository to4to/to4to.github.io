"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/#about" },
    { label: "Work", href: "/#work" },
    { label: "Socials", href: "/#socials" },
    { label: "Contact", href: "/#contact" },
];

const sectionIds = ["about", "work", "socials", "contact"];

export default function Banner() {
    const [activeSection, setActiveSection] = useState<string>("");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const observers: IntersectionObserver[] = [];

        for (const id of sectionIds) {
            const element = document.getElementById(id);

            if (!element) {
                continue;
            }

            const observer = new IntersectionObserver(
                (entries) => {
                    for (const entry of entries) {
                        if (entry.isIntersecting) {
                            setActiveSection(id);
                        }
                    }
                },
                { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
            );

            observer.observe(element);
            observers.push(observer);
        }

        return () => {
            for (const observer of observers) {
                observer.disconnect();
            }
        };
    }, []);

    return (
        <header className="sticky top-3 z-40 hero-stagger-1" aria-label="Site header">
            <div
                className={`flex flex-col gap-4 rounded-xl px-4 py-3 sm:flex-row sm:items-center sm:justify-between transition-all duration-500 ${
                    scrolled
                        ? "glass-card shadow-lg shadow-black/30"
                        : "bg-white/[0.04] backdrop-blur-sm border border-transparent shadow-sm"
                }`}
            >
                <Link
                    href="/"
                    className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-lg"
                >
                    <span
                        className="grid h-11 w-11 place-items-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.06] transition-transform duration-300 hover:scale-105"
                        aria-hidden="true"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element -- Tiny local mark; plain img avoids inline styles under the strict CSP. */}
                        <img
                            src="/brand/to4to-mark.png"
                            alt=""
                            width="44"
                            height="44"
                            className="h-full w-full object-cover"
                        />
                    </span>
                    <span>
                        <span className="block text-sm font-semibold text-zinc-50">to4to.dev</span>
                        <span className="block text-xs text-zinc-400">GenAI × SRE</span>
                    </span>
                </Link>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-zinc-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" aria-hidden="true" />
                        Improvements coming
                    </span>
                    <nav aria-label="On this page" className="flex flex-wrap items-center gap-1">
                        {links.map((link) => {
                            const hash = link.href.includes("#") ? link.href.split("#")[1] : "";
                            const isActive = hash ? activeSection === hash : false;

                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className={`relative rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20 ${
                                        isActive
                                            ? "text-zinc-50 bg-white/[0.08]"
                                            : "text-zinc-400 hover:text-zinc-50 hover:bg-white/[0.05]"
                                    }`}
                                    aria-current={isActive ? "true" : undefined}
                                >
                                    {link.label}
                                </a>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </header>
    );
}
