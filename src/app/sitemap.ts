import type { MetadataRoute } from "next";
import { freelanceOrigin } from "@/content/home-content";
import { blogs, siteOrigin } from "@/content/site-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: `${siteOrigin}/`, changeFrequency: "daily", priority: 1 },
        { url: `${freelanceOrigin}/`, changeFrequency: "weekly", priority: 0.9 },
        { url: `${siteOrigin}/blogs`, changeFrequency: "weekly", priority: 0.8 },
        { url: `${siteOrigin}/sponsor`, changeFrequency: "monthly", priority: 0.5 },
        ...blogs
            .filter((blog) => blog.link.startsWith(siteOrigin))
            .map((blog) => ({ url: blog.link, changeFrequency: "monthly" as const, priority: 0.6 })),
    ];
}
