import type { MetadataRoute } from "next";
import { getAllPosts } from "@/content/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://to4to.dev";
    const lastModified = new Date();

    const posts = getAllPosts();
    const postUrls: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.metadata.date),
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    return [
        {
            url: `${baseUrl}/`,
            lastModified,
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        ...postUrls,
    ];
}
