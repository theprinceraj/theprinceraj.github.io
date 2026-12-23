// JSON-LD rendered in the root layout. Built from site content so URLs and profiles live in one place.
import type { Metadata } from "next";
import { email, mediumProfile, siteOrigin, socialProfiles } from "@/content/site-content";
import { projects } from "@/content/projects";

const personId = `${siteOrigin}#person`;
const gstRecoPro = projects.find((project) => project.name === "GST Reco Pro");

// X, WhatsApp, LinkedIn and others cache images by address: raise v whenever an image changes
export const shareImagePath = "/images/share-recruiter.png?v=2";
export const freelanceShareImagePath = "/images/share-freelance.png?v=2";

// A page that sets openGraph replaces the layout's whole object, so every field is repeated here.
export const pageMetadata = (name: string, description: string, path: string): Metadata => {
    const title = `${name} | Prince Raj`;
    const image = { url: shareImagePath, width: 1200, height: 630, alt: "Prince Raj | Full Stack Developer" };
    return {
        title: name,
        description,
        alternates: { canonical: path },
        openGraph: { title, description, url: path, siteName: "Prince Raj", images: [image], locale: "en_US", type: "website" },
        twitter: { card: "summary_large_image", title, description, images: [image] },
    };
};

export const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: "Prince Raj",
    url: siteOrigin,
    sameAs: [...socialProfiles.map((profile) => profile.href), mediumProfile],
    identifier: "@theprinceraj",
    jobTitle: "Full-Stack Developer & SaaS Builder",
    email,
    image: `${siteOrigin}${shareImagePath}`,
    knowsAbout: [
        "Backend Engineering",
        "NestJS",
        "Node.js",
        "TypeScript",
        "API Design",
        "Authentication Systems",
        "Payment Integration",
        "Razorpay",
        "SaaS Products",
        "Database Architecture",
        "AI Governance",
        "Document Automation",
        "OCR",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
        "Prisma",
        "Cloud Deployment",
    ],
    worksFor: [
        { "@type": "Organization", name: "Zethy" },
        { "@type": "Organization", name: gstRecoPro?.name, url: gstRecoPro?.url },
    ],
};

export const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteOrigin}#website`,
    url: siteOrigin,
    name: "Prince Raj — Portfolio",
    description: "Prince Raj is a full-stack developer and SaaS builder. Portfolio, projects, and engineering blog.",
    author: { "@id": personId },
    inLanguage: "en-US",
};
