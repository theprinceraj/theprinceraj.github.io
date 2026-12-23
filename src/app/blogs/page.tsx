import { Blog } from "@/components/daylight/Blog";
import { blogs } from "@/content/site-content";
import { pageMetadata } from "@/content/structured-data";

export default function Page() {
    return (
        <>
            <Blog posts={blogs} />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": blogs.map((b) => ({
                            "@type": "Article",
                            headline: b.title,
                            description: b.description,
                            url: b.link,
                            datePublished: b.date,
                            keywords: b.niche,
                            author: { "@type": "Person", name: "Prince Raj" },
                        })),
                    }),
                }}
            />
        </>
    );
}

export const metadata = pageMetadata(
    "Blog",
    "What I learned building backends: authentication, payments, security and data structures.",
    "/blogs",
);
