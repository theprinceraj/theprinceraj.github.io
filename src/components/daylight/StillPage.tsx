"use client";

import { Briefcase, FileText, House, LayoutGrid, Mail, Plus } from "lucide-react";
import { Afacad } from "next/font/google";
import { CSSProperties, ReactNode } from "react";
import windowLight from "@/assets/images/window-light.webp";
import { projectMailto, resumeHref } from "@/content/home-content";
import { Dock, DockItem } from "./Dock";
import { hourOf, lightBetween, Site } from "./hours";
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

const lightAt = (screen: number) => lightBetween(hourOf("recruiter", screen), hourOf("recruiter", screen), 0, false);
const lights = { morning: lightAt(1), afternoon: lightAt(4) };

type Props = { site: Site; time?: keyof typeof lights; children: ReactNode };

/** The homepage's wall and menu in light that doesn't move, for the pages around it. */
export const StillPage = ({ site, time = "morning", children }: Props) => (
    <div
        className={`${afacad.variable} ${page.page} ${site === "freelance" ? page.hearts : ""} ${styles.still}`}
        data-time={time}
        style={
            { ...lights[time].css, "--sun": lights[time].sun, "--window": `url(${windowLight.src})` } as CSSProperties
        }>
        <div className={page.room}>
            <div className={styles.window} />
        </div>
        {children}
        <Dock site={site} items={menus[site]} />
    </div>
);
