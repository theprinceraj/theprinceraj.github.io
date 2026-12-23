import { Briefcase, LayoutGrid, MessageSquareQuote, Plus } from "lucide-react";
import type { Metadata } from "next";
import { NumberCard } from "@/components/daylight/cards";
import { ContactLinks } from "@/components/daylight/ContactLinks";
import { Daylight, Screen } from "@/components/daylight/Daylight";
import { CopyButton, CopyEmailButton, Envelope, FillSlipButton } from "@/components/daylight/Envelope";
import { external } from "@/components/daylight/external";
import styles from "@/components/daylight/daylight.module.css";
import { PickingProvider } from "@/components/daylight/picking";
import { ServicesCard, ServicesWords } from "@/components/daylight/Services";
import { TestimonialsCard, TestimonialsWords } from "@/components/daylight/Testimonials";
import { Buttons, ExternalIcon, projectScreens } from "@/components/daylight/words";
import {
    clientProjects,
    clientQuotes,
    freelanceOrigin,
    leadQuote,
    projectMailto,
    recruiterHref,
    services,
} from "@/content/home-content";
import { email } from "@/content/site-content";
import { freelanceShareImagePath } from "@/content/structured-data";

const title = "Hire Prince Raj | Freelance developer";
const description = "Prince Raj builds online stores, SaaS products, backends and AI automation for businesses.";

const shareImage = { url: freelanceShareImagePath, width: 1200, height: 630, alt: title };

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: `${freelanceOrigin}/` },
    openGraph: { title, description, url: freelanceOrigin, siteName: "Prince Raj", images: [shareImage], type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

const screens: Screen[] = [
    {
        id: "top",
        kind: "hero",
        words: (
            <>
                <h1 className={styles.title}>Hire Prince</h1>
                <p className={styles.lead}>I build online stores, SaaS products and the systems behind them.</p>
                <p className={styles.note}>
                    Freelance developer in India, working with founders, agencies and businesses.
                </p>
                <Buttons
                    links={[
                        { label: "Start a project", href: projectMailto },
                        { label: "See my work", href: "#work" },
                    ]}
                />
            </>
        ),
    },
    {
        id: "on-time",
        kind: "statement",
        card: <NumberCard value="15" label="days ahead of schedule" />,
        words: (
            <>
                <h2 className={styles.title}>“{leadQuote.headline}”</h2>
                <p className={styles.note}>“{leadQuote.text}”</p>
                <p className={styles.note}>
                    <a href={leadQuote.href} {...external(leadQuote.href)}>
                        <b>{leadQuote.name}</b>, {leadQuote.role}
                        <ExternalIcon label="(LinkedIn, opens in a new tab)" />
                    </a>
                </p>
            </>
        ),
    },
    ...projectScreens(clientProjects),
    {
        id: "services",
        kind: "list",
        card: <ServicesCard services={services} />,
        words: <ServicesWords title="What I do" services={services} email={email} />,
    },
    {
        id: "clients",
        kind: "list",
        card: <TestimonialsCard people={clientQuotes} />,
        words: <TestimonialsWords title="What people say" people={clientQuotes} />,
    },
    {
        id: "contact",
        kind: "end",
        isWide: true,
        card: <Envelope email={email} href={projectMailto} />,
        words: (
            <>
                <div className={styles.withSlip}>
                    <h2 className={styles.title}>Tell me in four lines</h2>
                    <p className={styles.lead}>
                        Turn the envelope over, fill in the slip, and it opens as an email to me. Or write your own to{" "}
                        <a href={projectMailto}>{email}</a>.
                    </p>
                    <p className={styles.buttons}>
                        <FillSlipButton />
                        <CopyEmailButton email={email} />
                    </p>
                </div>
                <div className={styles.withoutSlip}>
                    <h2 className={styles.title}>What do you need?</h2>
                    <p className={styles.lead}>A few lines is enough to start.</p>
                    <Buttons links={[{ label: "Start a project", href: projectMailto }]}>
                        <CopyButton text={email}>Copy email</CopyButton>
                    </Buttons>
                </div>
                <ContactLinks otherSite={{ label: "Hiring for a role?", href: recruiterHref }} />
            </>
        ),
    },
];

const menu = [
    { label: "Work", href: "#work", icon: <Briefcase aria-hidden /> },
    { label: "Services", href: "#services", icon: <LayoutGrid aria-hidden /> },
    { label: "Reviews", href: "#clients", icon: <MessageSquareQuote aria-hidden /> },
    { label: "Start a project", href: projectMailto, icon: <Plus aria-hidden /> },
];

export default function FreelanceHome() {
    return (
        <PickingProvider>
            <Daylight
                site="freelance"
                screens={screens}
                menu={menu}
                otherSite={{ href: recruiterHref, label: "Flip me if you're a recruiter", hint: "Hiring? Try me the other way up" }}
            />
        </PickingProvider>
    );
}
