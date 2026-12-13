import { Calendar, Clock } from "lucide-react";
import type { PostMetadata } from "@/content/posts";
import BackToBlog from "@/components/blog/BackToBlog";

type BlogHeaderProps = {
    metadata: PostMetadata;
};

export default function BlogHeader({ metadata }: BlogHeaderProps) {
    return (
        <header className="mb-10 reveal-on-scroll">
            <BackToBlog />
            <h1 className="mt-8 text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                {metadata.title}
            </h1>
            
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <time dateTime={metadata.date} suppressHydrationWarning>
                        {new Date(metadata.date).toLocaleDateString('en-US', {
                            timeZone: 'UTC',
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                        })}
                    </time>
                </span>
                <span className="hidden sm:inline text-zinc-600 dark:text-zinc-300">•</span>
                <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    <span>{metadata.readingTime}</span>
                </span>
            </div>
            
            <div className="mt-6 flex flex-wrap gap-2">
                {metadata.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center rounded-md bg-black/[0.06] dark:bg-white/[0.08] px-2.5 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                        {tag}
                    </span>
                ))}
            </div>
            
            <hr className="mt-10 border-black/10 dark:border-white/10" />
        </header>
    );
}
