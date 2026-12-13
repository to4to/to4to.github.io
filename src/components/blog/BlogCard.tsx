import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { Post } from "@/content/posts";

type BlogCardProps = {
    post: Post;
    index: number;
};

const BlogCard = ({ post, index }: BlogCardProps) => {
    return (
        <article
            className={`group card-hover gradient-border-accent rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] p-6 sm:p-7 relative overflow-hidden stagger-${(index % 6) + 1}`}
            style={{ animationDelay: `calc(var(--stagger-delay) + 100ms)` }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
            
            <div className="relative flex flex-col h-full">
                <div className="flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400 mb-4">
                    <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <time dateTime={post.metadata.date} suppressHydrationWarning>
                            {new Date(post.metadata.date).toLocaleDateString('en-US', {
                                timeZone: 'UTC',
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                            })}
                        </time>
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{post.metadata.readingTime}</span>
                    </span>
                </div>
                
                <h3 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 mb-3 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                    <Link href={`/blog/${post.slug}` as Route} className="focus:outline-none">
                        <span className="absolute inset-0" aria-hidden="true" />
                        {post.metadata.title}
                    </Link>
                </h3>
                
                <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 mb-6 flex-grow">
                    {post.metadata.description}
                </p>
                
                <div className="mt-auto flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                        {post.metadata.tags.map((tag) => (
                            <span key={tag} className="inline-flex items-center rounded-md bg-black/[0.04] dark:bg-white/[0.05] px-2 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 ring-1 ring-inset ring-black/10 dark:ring-white/10">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <span className="flex items-center text-sm font-semibold text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                        Read
                        <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                </div>
            </div>
        </article>
    );
};

export default BlogCard;
