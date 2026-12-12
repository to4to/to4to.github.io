import { getPostBySlug, posts } from "@/content/posts";
import BlogHeader from "@/components/blog/BlogHeader";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        return {
            title: "Post Not Found",
        };
    }

    return {
        title: `${post.metadata.title} | to4to.dev`,
        description: post.metadata.description,
        openGraph: {
            title: post.metadata.title,
            description: post.metadata.description,
            type: "article",
            publishedTime: post.metadata.date,
            tags: post.metadata.tags,
        },
    };
}

export default async function BlogPost({ params }: Props) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const { default: PostContent } = await import(`@/content/posts/${slug}.mdx`);

    return (
        <article>
            <BlogHeader metadata={post.metadata} />
            <div className="prose-container reveal-on-scroll" style={{ animationDelay: "150ms" }}>
                <PostContent />
            </div>
        </article>
    );
}

export function generateStaticParams() {
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export const dynamicParams = false;
