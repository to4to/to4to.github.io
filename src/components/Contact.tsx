import CopyEmailButton from "@/components/CopyEmailButton";
import { ArrowUpRight, Mail } from "lucide-react";

const contactNotes = ["Open to roles", "Project work", "Collaboration"];

const Contact = () => {
    const emailAddress = "contact@to4to.dev";
    const mailtoUrl = `mailto:${emailAddress}`;
    const emailSubject = "Let's connect about a software opportunity";
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}&su=${encodeURIComponent(emailSubject)}`;

    return (
        <section id="contact" className="scroll-mt-24 py-12 sm:py-16 reveal-scale-on-scroll">
            <div className="grid overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] shadow-xl shadow-black/10 dark:shadow-black/30 lg:grid-cols-[1fr_0.62fr]">
                <div className="p-6 sm:p-8 lg:p-10">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-300">
                        Contact
                    </p>
                    <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                        Let&apos;s talk about the next build.
                    </h2>
                    <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600 dark:text-zinc-400">
                        I am open to software development opportunities, focused project work,
                        and practical conversations around building reliable products.
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                        {contactNotes.map((note) => (
                            <span
                                key={note}
                                className="rounded-full border border-black/10 dark:border-white/10 bg-gradient-to-r from-white/[0.05] to-white/[0.03] px-3.5 py-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400 transition-colors hover:border-black/15 dark:hover:border-white/15 hover:from-white/[0.06] hover:to-white/[0.05]"
                            >
                                {note}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="animated-gradient-bg border-t border-black/10 dark:border-white/10 p-6 text-white sm:p-8 lg:border-l lg:border-t-0 lg:p-10 relative overflow-hidden">
                    {/* Decorative glow orbs */}
                    <div className="absolute top-6 right-8 h-32 w-32 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />
                    <div className="absolute bottom-8 left-4 h-24 w-24 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />

                    <div className="relative flex h-full flex-col justify-between gap-8">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300/80">
                                Email
                            </p>
                            <a
                                href={mailtoUrl}
                                className="mt-3 inline-flex break-all text-lg font-semibold text-white underline decoration-white/15 underline-offset-4 transition hover:decoration-white/40"
                            >
                                {emailAddress}
                            </a>
                        </div>

                        <div className="grid gap-3">
                            <a
                                href={gmailUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                referrerPolicy="no-referrer"
                                className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-50 px-5 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                            >
                                <Mail className="h-4 w-4" aria-hidden="true" />
                                Send email
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                            <CopyEmailButton emailAddress={emailAddress} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
