export type PostMetadata = {
    title: string;
    description: string;
    date: string;
    tags: string[];
    readingTime: string;
};

export type Post = {
    slug: string;
    metadata: PostMetadata;
};

export const posts: Post[] = [
    {
        slug: "hello-world",
        metadata: {
            title: "Hello World: My New MDX Blog",
            description: "Welcome to my new blog! This post demonstrates the capabilities of the MDX setup.",
            date: "2026-05-31",
            tags: ["intro", "web-dev"],
            readingTime: "2 min read",
        },
    },
];

export function getAllPosts(): Post[] {
    return posts.sort((a, b) => new Date(b.metadata.date).getTime() - new Date(a.metadata.date).getTime());
}

export function getPostBySlug(slug: string): Post | undefined {
    return posts.find((post) => post.slug === slug);
}
