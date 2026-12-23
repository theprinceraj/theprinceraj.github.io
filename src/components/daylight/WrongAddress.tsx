"use client";

import { CSSProperties, useSyncExternalStore } from "react";
import { projectMailto } from "@/content/home-content";
import type { Site } from "./hours";
import { StillPage } from "./StillPage";
import styles from "./wrongAddress.module.css";

const LONGEST_PATH = 40;
/** Longer paths are set small, so they need darker letters */
const SMALL_PATH = 14;

const links: Record<Site, { label: string; href: string }[]> = {
    recruiter: [
        { label: "Go home", href: "/" },
        { label: "See my work", href: "/#work" },
        { label: "Blog", href: "/blogs" },
    ],
    freelance: [
        { label: "Go home", href: "/" },
        { label: "See my work", href: "/#work" },
        { label: "Start a project", href: projectMailto },
    ],
};

// The address can't change without loading another page
const neverChanges = () => () => {};
const readPath = () => window.location.pathname;
/** "/my%20page" as the visitor typed it: "/my page" */
const asTyped = (path: string) => {
    try {
        return decodeURI(path);
    } catch {
        return path;
    }
};
const readSite = (): Site => (window.location.hostname.startsWith("freelance.") ? "freelance" : "recruiter");

/** Shows which part of the address is right and which part isn't. */
export const WrongAddress = () => {
    // One prebuilt page answers every wrong address on both sites, so only the browser knows which one it was
    const path = useSyncExternalStore(neverChanges, readPath, () => null);
    const site = useSyncExternalStore(neverChanges, readSite, () => "recruiter" as const);
    const letters = Array.from(asTyped(path ?? "/"));
    const shown = letters.length > LONGEST_PATH ? [...letters.slice(0, LONGEST_PATH - 1), "…"] : letters;

    return (
        <StillPage site={site}>
            {/* Runs before the first paint, so clients don't see the recruiters' night first */}
            <script
                dangerouslySetInnerHTML={{
                    __html: `if(location.hostname.startsWith("freelance."))document.documentElement.dataset.host="freelance"`,
                }}
            />
            <noscript>
                <style>{`.${styles.words},nav{visibility:visible!important}.${styles.address}{display:none}`}</style>
            </noscript>
            <main className={styles.words} data-site={site} data-known={path ? "" : undefined}>
                <h1>404, page not found</h1>
                <div className={styles.address}>
                    <p className={styles.right}>
                        <span>{site === "freelance" ? "freelance.theprinceraj.in" : "theprinceraj.in"}</span>
                        <small>This part is right.</small>
                    </p>
                    <p
                        className={styles.wrong}
                        data-small={shown.length > SMALL_PATH ? "" : undefined}
                        style={{ "--letters": shown.length } as CSSProperties}>
                        <span>{shown.join("")}</span>
                        <small>This part doesn&apos;t exist.</small>
                    </p>
                </div>
                <nav aria-label="Ways back" className={styles.links}>
                    {links[site].map(({ label, href }) => (
                        <a key={label} href={href}>
                            {label}
                        </a>
                    ))}
                </nav>
            </main>
        </StillPage>
    );
};
