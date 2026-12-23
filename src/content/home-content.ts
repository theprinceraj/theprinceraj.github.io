// Copy for the two homepages: recruiters (theprinceraj.in) and freelance clients (freelance.theprinceraj.in).
import { StaticImageData } from "next/image";
import ayushPhoto from "@/assets/images/ayush-yadav-avatar.webp";
import deepakPhoto from "@/assets/images/deepak-kumar-avatar.webp";
import savanPhoto from "@/assets/images/grown-up-marketing.webp";
import gstRecoProImage from "@/assets/images/gst-reco-pro-page.webp";
import coverGeniusLogo from "@/assets/images/logo-cover-genius.webp";
import gstRecoProLogo from "@/assets/images/logo-gst-reco-pro.webp";
import markshifyLogo from "@/assets/images/logo-markshify.webp";
import narulaLogo from "@/assets/images/logo-narula-institute.webp";
import qoodyLogo from "@/assets/images/logo-qoody.webp";
import ratofyLogo from "@/assets/images/logo-ratofy.webp";
import sentinelLogo from "@/assets/images/logo-sentinel.webp";
import smartPasteLogo from "@/assets/images/logo-smart-paste.webp";
import zethyLogo from "@/assets/images/logo-zethy.webp";
import qubrixImage from "@/assets/images/qubrix-github.webp";
import rohanPhoto from "@/assets/images/rohan-singh-avatar.webp";
import shanzilPhoto from "@/assets/images/shanzil-avatar.webp";
import smokeAndSageImage from "@/assets/images/smoke-and-sage-landing-page.webp";
import storyAlbumImage from "@/assets/images/story-album-landing-page.webp";
import wakacraftImage from "@/assets/images/wakacraft-landing-page.webp";
import type { DrawingName } from "@/components/daylight/drawings";
import { email, siteOrigin } from "@/content/site-content";

const isDev = process.env.NODE_ENV === "development";
export const freelanceOrigin = "https://freelance.theprinceraj.in";
export const recruiterHref = isDev ? "http://localhost:4000" : siteOrigin;
export const freelanceHref = isDev ? "http://freelance.localhost:4000" : freelanceOrigin;

export const resumeHref = "/resume_backend.pdf";
export const projectMailto = `mailto:${email}?subject=${encodeURIComponent("Project enquiry")}`;
export const securityArticleHref =
    "https://medium.com/@theprinceraj/discovering-a-security-flaw-in-a-government-portal-used-by-3-lakh-students-ad3bf67a0513";

type Link = { label: string; href: string };

export type HomeProject = {
    name: string;
    line: string;
    body?: string;
    stack?: string;
    image: StaticImageData;
    links: Link[];
};

export const recruiterProjects: HomeProject[] = [
    {
        name: "GST Reco Pro",
        line: "Turns piles of tax PDFs into Excel. Nothing gets uploaded.",
        body: "Accountants can't send client tax data to a stranger's server, so all the parsing runs in their own browser, inside Web Workers. Over 165 users and 10,000 PDFs so far, with credits sold through Razorpay.",
        stack: "TanStack Start, React, TypeScript, Supabase, Razorpay, pdf.js",
        image: gstRecoProImage,
        links: [
            { label: "gstrecopro.in", href: "https://gstrecopro.in" },
            { label: "Launch video", href: "https://www.youtube.com/watch?v=MR8hMd3QWLo" },
        ],
    },
    {
        name: "wakacraft",
        line: "WakaTime, but open source and yours to host.",
        body: "It speaks the WakaTime API, so the editor plugins people already use just work. Dashboards, goals, teams, invoices and full-history import, all free.",
        stack: "Next.js, TypeScript, MongoDB, Better Auth, Vitest",
        image: wakacraftImage,
        links: [
            { label: "wakacraft.tech", href: "https://wakacraft.tech" },
            { label: "Source", href: "https://github.com/theprinceraj/wakacraft" },
        ],
    },
    {
        name: "Qubrix",
        line: "A benchmarking platform for AI coding agents.",
        body: "It will run an agent's code in isolation and report which tests pass. Work in progress: I'm building it to learn the concepts. So far it runs untrusted Python with time, CPU and memory limits, and Docker isolation is underway.",
        stack: "Python, Linux, Docker",
        image: qubrixImage,
        links: [{ label: "Source", href: "https://github.com/theprinceraj/qubrix" }],
    },
];

export type SmallProject = {
    name: string;
    line: string;
    href: string;
    logo: StaticImageData;
    /** The product's own colours, for the card */
    background: string;
    ink: string;
    runsOn: "Web" | "Android" | "Windows";
};

export const smallerProjects: SmallProject[] = [
    {
        name: "Sentinel",
        line: "Proxy that strips personal data and blocks prompt injection before a prompt reaches the LLM.",
        href: "https://sentinel.theprinceraj.in",
        logo: sentinelLogo,
        background: "#1b1c1b",
        ink: "#ffffff",
        runsOn: "Web",
    },
    {
        name: "Cover Genius",
        line: "AI cover letter generator that tailors a letter to a resume PDF and a job description.",
        href: "https://cv.theprinceraj.in",
        logo: coverGeniusLogo,
        background: "#fefefe",
        ink: "#23262d",
        runsOn: "Web",
    },
    {
        name: "Qoody",
        line: "Free Android expense tracker that logs UPI, card and bank payments from notifications and SMS.",
        href: "https://prince.is-a.dev/qoody/",
        logo: qoodyLogo,
        background: "#1b1a17",
        ink: "#faf7f2",
        runsOn: "Android",
    },
    {
        name: "Smart Paste",
        line: "Windows tray app that asks an AI model which copied item fits the active window, then pastes it.",
        href: "https://github.com/theprinceraj/paste-smart",
        logo: smartPasteLogo,
        background: "#d9e5fb",
        ink: "#14284b",
        runsOn: "Windows",
    },
    {
        name: "Markshify",
        line: "OCR scanner that turns marksheets into structured CSV for college exam cells.",
        href: "https://github.com/theprinceraj/Markshify",
        logo: markshifyLogo,
        background: "#e6f3ff",
        ink: "#1d3150",
        runsOn: "Web",
    },
];

export type Job = {
    /** Role and company */
    title: string;
    dates: string;
    body?: string;
    logo?: StaticImageData;
};

/** The last screen for recruiters */
export const shortVersion = [
    { label: "Now", value: "Full stack developer at Zethy" },
    { label: "I build", value: "APIs, auth, payments, and the products on top" },
    { label: "With", value: "TypeScript, NestJS, MongoDB, PostgreSQL" },
    { label: "Graduating", value: "2027, B.Tech in AI and ML" },
    { label: "Based in", value: "India" },
];

// Matches linkedin.com/in/theprinceraj, newest first
export const experience: Job[] = [
    {
        title: "Full stack developer, Zethy",
        dates: "Aug 2026 to now",
        body: "I build an internal operations platform: role-based permissions for every module, and product changes with approvals, version history and rollbacks. Also built and deployed a booth tracking app for an international event expecting 20,000 people. Interned until October.",
        logo: zethyLogo,
    },
    {
        title: "Co-founder, GST Reco Pro",
        dates: "Jul 2026 to now",
        body: "Data extraction and privacy. 165+ users and over 10,000 PDFs processed so far.",
        logo: gstRecoProLogo,
    },
    {
        title: "Freelance developer",
        dates: "Jan to Jun 2026",
        body: "Worked on several client projects, including online stores, websites and backends.",
    },
    {
        title: "Co-founder, EchoMate",
        dates: "Sep to Dec 2025",
        body: "AI voice calling for outbound lead campaigns.",
    },
    {
        title: "Backend intern, Ratofy",
        dates: "Jan to Jul 2025",
        logo: ratofyLogo,
    },
    {
        title: "B.Tech, Narula Institute of Technology",
        dates: "2023 to now",
        body: "AI and ML, CGPA 8.73. Co-inventor on a published patent application.",
        logo: narulaLogo,
    },
];

export type Service = { name: string; body: string; drawing: DrawingName };

export const services: Service[] = [
    { name: "Online stores", body: "Shopify, WordPress, or a custom storefront with its own admin panel when those won't stretch.", drawing: "store" },
    { name: "SaaS products", body: "Sign-in, billing, dashboards, and the one feature people actually pay for.", drawing: "dashboard" },
    { name: "Backends", body: "Data, permissions, payments and notifications. The part nobody sees until it breaks.", drawing: "backend" },
    { name: "AI & documents", body: "Pull data out of PDFs and scans, or add AI without leaking private information.", drawing: "documents" },
];

export const clientProjects: HomeProject[] = [
    {
        name: "The Story Album Company",
        line: "A shop where people turn their photos into printed albums.",
        body: "I was lead contributor across the storefront, admin panel and API.",
        image: storyAlbumImage,
        links: [{ label: "thestoryalbum.com", href: "https://thestoryalbum.com" }],
    },
    {
        name: "Smoke & Sage",
        line: "A Shopify store for a small-batch herbal blend brand.",
        image: smokeAndSageImage,
        links: [{ label: "smokeandsage.in", href: "https://smokeandsage.in" }],
    },
    {
        name: "GST Reco Pro",
        line: "Turns tax PDFs into Excel for Indian accountants.",
        body: "With accounts, payments and an admin dashboard. Live, with 165+ users and over 10,000 PDFs processed.",
        image: gstRecoProImage,
        links: [{ label: "gstrecopro.in", href: "https://gstrecopro.in" }],
    },
];

// Excerpts are verbatim from the full testimonials in site-content.ts
export const leadQuote = {
    headline: "He delivered the store live 15 days ahead of schedule.",
    text: "If something was going to take longer than planned, he flagged it and gave a new timeline before I had to ask. That's rare. […] I've worked with 3-5 web developers on client projects. Prince Raj is the one I keep coming back to, and the one I refer out.",
    name: "Sundara Gandhi",
    role: "Senior Digital Marketing Specialist",
    href: "https://www.linkedin.com/in/sundara-gandhi-muthu-shyam-8a6357234",
};

export type ClientQuote = { text: string; name: string; role?: string; photo: StaticImageData; href?: string };

export const clientQuotes: ClientQuote[] = [
    {
        text: "It’s live now and I absolutely love your work — it's even better than I imagined!",
        name: "Savan",
        role: "Owner, Grown Up Marketing",
        photo: savanPhoto,
    },
    {
        text: "He is a really great person to work with and treats our work as his own.",
        name: "Shanzil",
        role: "Marketing Head, TotalEdge",
        photo: shanzilPhoto,
        href: "https://www.linkedin.com/in/shanzil-x-37b9981a9",
    },
    {
        text: "He tackles complex systems with ease and always delivers clean, scalable solutions.",
        name: "Rohan Singh",
        role: "Founder, MindMates.in",
        photo: rohanPhoto,
        href: "https://www.linkedin.com/in/rohan3001",
    },
    {
        text: "He takes on challenges with a lot of determination.",
        name: "Ayush Yadav",
        role: "Co-founder, EchoMate",
        photo: ayushPhoto,
        href: "https://www.linkedin.com/in/ayush215mb",
    },
    {
        text: "A developer who not only writes exceptional code but also brings humility, patience, and genuine passion into every project.",
        name: "Deepak Kumar",
        photo: deepakPhoto,
        href: "https://www.linkedin.com/in/deepak-kumar62066",
    },
];
