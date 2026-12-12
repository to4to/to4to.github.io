import { getAllPosts } from "@/content/posts";
import BlogCard from "@/components/blog/BlogCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blog | Himanshu Kumar Singh",
    description: "Writing about software development, reliable systems, and developer tooling.",
};

export default function BlogIndex() {
    const posts = getAllPosts();

    return (
        <section className="reveal-on-scroll">
            <div className="mb-10">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600">
                    Blog
                </p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                    Writing & Thoughts
                </h1>
                <p className="mt-5 text-base leading-8 text-slate-600">
                    Articles about software development, reliable systems, and developer tooling.
                </p>
            </div>

            <div className="flex flex-col gap-6">
                {posts.map((post, index) => (
                    <BlogCard key={post.slug} post={post} index={index} />
                ))}
            </div>
        </section>
    );
}
