"use client";

import { Briefcase, FileText, House, LayoutGrid, Mail, Plus } from "lucide-react";
import { Afacad } from "next/font/google";
import { CSSProperties, ReactNode } from "react";
import windowLight from "@/assets/images/window-light.webp";
import { projectMailto, resumeHref } from "@/content/home-content";
import { Dock, DockItem } from "./Dock";
import { dayHour, hourOf, lightBetween, Site } from "./hours";
import page from "./daylight.module.css";
import styles from "./stillPage.module.css";

const afacad = Afacad({ subsets: ["latin"], variable: "--font-afacad" });

const home = { label: "Home", href: "/", icon: <House aria-hidden /> };
const work = { label: "Work", href: "/#work", icon: <Briefcase aria-hidden /> };

const menus: Record<Site, DockItem[]> = {
    recruiter: [
        home,
        work,
        { label: "Resume", href: resumeHref, icon: <FileText aria-hidden /> },
        { label: "Contact", href: "/#contact", icon: <Mail aria-hidden /> },
    ],
    freelance: [
        home,
        work,
        { label: "Services", href: "/#services", icon: <LayoutGrid aria-hidden /> },
        { label: "Start a project", href: projectMailto, icon: <Plus aria-hidden /> },
    ],
};

// Where the window's light falls. Recruiters see it by moonlight.
const HOURS = { morning: 1, afternoon: 4 };

type Props = { site: Site; time?: keyof typeof HOURS; children: ReactNode };

/** The homepage's wall and menu in light that doesn't move, for the pages around it. */
export const StillPage = ({ site, time = "morning", children }: Props) => {
    const hour = site === "recruiter" ? hourOf(site, HOURS[time]) : dayHour(HOURS[time]);
    const light = lightBetween(hour, hour, 0, false);
    return (
        <div
            className={`${afacad.variable} ${page.page} ${site === "freelance" ? page.hearts : ""} ${styles.still}`}
            data-site={site}
            data-time={time}
            style={
                { ...light.css, "--sun": light.sun, "--window": `url(${windowLight.src})` } as CSSProperties
            }>
            <div className={page.room}>
                <div className={styles.window} />
            </div>
            {children}
            <Dock site={site} items={menus[site]} />
        </div>
    );
};
