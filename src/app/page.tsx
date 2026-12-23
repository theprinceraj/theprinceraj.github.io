import Image from "next/image";
import { Briefcase, Clock, FileText, LayoutGrid, Mail } from "lucide-react";
import { BuildsCard, BuildsWords } from "@/components/daylight/Builds";
import { NumberCard, PipCard } from "@/components/daylight/cards";
import { ContactLinks } from "@/components/daylight/ContactLinks";
import { Daylight, Screen } from "@/components/daylight/Daylight";
import { Suit } from "@/components/daylight/Suit";
import styles from "@/components/daylight/daylight.module.css";
import { PickingProvider } from "@/components/daylight/picking";
import { Buttons, Facts, Items, Links, projectScreens } from "@/components/daylight/words";
import {
    experience,
    freelanceHref,
    recruiterProjects,
    resumeHref,
    securityArticleHref,
    shortVersion,
    smallerProjects,
} from "@/content/home-content";
import { email } from "@/content/site-content";

const mailto = `mailto:${email}`;

const screens: Screen[] = [
    {
        id: "top",
        kind: "hero",
        words: (
            <>
                <h1 className={styles.title}>Prince Raj</h1>
                <p className={styles.lead}>
                    Full stack developer. I build systems people can rely on: APIs, auth, payments and the products around them.
                </p>
                <Buttons
                    links={[
                        { label: "See my work", href: "#work" },
                        { label: "View resume", href: resumeHref },
                    ]}
                />
            </>
        ),
    },
    ...projectScreens(recruiterProjects),
    {
        id: "experience",
        kind: "list",
        card: <PipCard count={experience.length} site="recruiter" />,
        words: (
            <Items title="Experience">
                {experience.map(({ title, dates, body, logo }) => (
                    <li key={title} className={styles.job}>
                        <div className={styles.logo}>
                            {logo ? <Image src={logo} alt="" sizes="96px" /> : <Suit site="recruiter" />}
                        </div>
                        <div>
                            <div className={styles.role}>
                                <b>{title}</b>
                                <span>{dates}</span>
                            </div>
                            {body && <span>{body}</span>}
                        </div>
                    </li>
                ))}
            </Items>
        ),
    },
    {
        id: "security",
        kind: "statement",
        card: <NumberCard value="300K+" label="students" />,
        words: (
            <>
                <h2 className={styles.title}>I found a hole in a government portal used by 300K+ students</h2>
                <p className={styles.lead}>
                    Broken access control. I confirmed it, reported it through CERT-In, and it got fixed.
                </p>
                <Links withIcons links={[{ label: "Read the whole story", href: securityArticleHref }]} />
            </>
        ),
    },
    {
        id: "builds",
        kind: "list",
        card: <BuildsCard projects={smallerProjects} />,
        words: <BuildsWords title="Smaller builds" projects={smallerProjects} />,
    },
    {
        id: "contact",
        kind: "end",
        words: (
            <>
                <h2 className={styles.title}>The short version</h2>
                <Facts facts={[...shortVersion, { label: "Email", value: <a href={mailto}>{email}</a> }]} />
                <Buttons
                    links={[
                        { label: "Email me", href: mailto },
                        { label: "View resume", href: resumeHref },
                    ]}
                />
                <ContactLinks
                    pages={[
                        { label: "Blog", href: "/blogs" },
                        { label: "Sponsor", href: "/sponsor" },
                    ]}
                    otherSite={{ label: "Freelance work", href: freelanceHref }}
                />
            </>
        ),
    },
];

const menu = [
    { label: "Work", href: "#work", icon: <Briefcase aria-hidden /> },
    { label: "Experience", href: "#experience", icon: <Clock aria-hidden /> },
    { label: "Builds", href: "#builds", icon: <LayoutGrid aria-hidden /> },
    { label: "Resume", href: resumeHref, icon: <FileText aria-hidden /> },
    { label: "Contact", href: "#contact", icon: <Mail aria-hidden /> },
];

export default function RecruiterHome() {
    return (
        <PickingProvider>
            <Daylight
                site="recruiter"
                screens={screens}
                menu={menu}
                otherSite={{ href: freelanceHref, label: "Flip me for freelance work", hint: "Other way up, I freelance" }}
            />
        </PickingProvider>
    );
}
