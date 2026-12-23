"use client";

import { Afacad } from "next/font/google";
import { CSSProperties, MouseEvent, PointerEvent, ReactNode, useEffect, useRef, useState } from "react";
import windowLight from "@/assets/images/window-light.webp";
import { PrinceFace } from "./cards";
import { Dock, DockItem } from "./Dock";
import { prefersLessMotion, startDaylight } from "./engine";
import { hourOf, lightBetween, Site } from "./hours";
import styles from "./daylight.module.css";
import firstPaint from "./firstPaint.module.css";

const afacad = Afacad({ subsets: ["latin"], variable: "--font-afacad" });

export type Screen = {
    id: string;
    kind: "hero" | "work" | "list" | "statement" | "end";
    /** What the card shows. Left out, it is the two-headed prince. */
    card?: ReactNode;
    /** The card lies on its side. Project screens always do. */
    isWide?: boolean;
    words: ReactNode;
};

type Props = {
    site: Site;
    screens: Screen[];
    menu: DockItem[];
    /** The other site, opened by turning the card over */
    otherSite: { href: string; label: string; hint: string };
};

/** Cards on a wall while one day passes. Every screen of scrolling is an hour, and slides the next card in from alternate sides. */
export const Daylight = ({ site, screens, menu, otherSite }: Props) => {
    const [current, setCurrent] = useState(0);
    const rootRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const engineRef = useRef<ReturnType<typeof startDaylight>>(null);

    useEffect(() => {
        if (!rootRef.current || !canvasRef.current) return;
        const engine = startDaylight({
            root: rootRef.current,
            canvas: canvasRef.current,
            lightSrc: windowLight.src,
            site,
            onScreen: setCurrent,
        });
        engineRef.current = engine;
        return engine.stop;
    }, [site]);

    // Covers the card itself and any link to the other site among the words
    const handleClick = (event: MouseEvent) => {
        if (!(event.target as Element).closest("[data-turns-site]")) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || prefersLessMotion()) return;
        event.preventDefault();
        engineRef.current?.leaveTo(otherSite.href);
    };

    const tilt = (card: HTMLElement, x: number, y: number) => {
        card.style.setProperty("--tilt-x", `${-y * 8}deg`);
        card.style.setProperty("--tilt-y", `${x * 10}deg`);
    };

    const handleMove = (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== "mouse" || prefersLessMotion()) return;
        const box = event.currentTarget.getBoundingClientRect();
        tilt(event.currentTarget, (event.clientX - box.left) / box.width - 0.5, (event.clientY - box.top) / box.height - 0.5);
    };

    const start = hourOf(site, 0);
    const [windowX, windowY, lean] = start.window;
    const activeHref = menu.findLast(({ href }) => {
        const index = screens.findIndex((screen) => href === `#${screen.id}`);
        return index >= 0 && index <= current;
    })?.href;

    return (
        <div
            ref={rootRef}
            onClick={handleClick}
            className={`${afacad.variable} ${styles.page} ${site === "freelance" ? styles.hearts : ""}`}
            style={lightBetween(start, start, 0, false).css as CSSProperties}>
            {/* Runs before the first paint: someone who just turned the card has already seen this wall lit */}
            <script
                dangerouslySetInnerHTML={{
                    __html: `if(document.referrer.startsWith(${JSON.stringify(otherSite.href)}))document.documentElement.dataset.arriving=""`,
                }}
            />
            {/* Browsers that can open the other site in the background do so once someone points at the card */}
            <script
                type="speculationrules"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({ prerender: [{ urls: [otherSite.href], eagerness: "moderate" }] }),
                }}
            />
            <div className={styles.room} data-room>
                <div className={styles.light} aria-hidden>
                    <div
                        className={`${styles.firstLight} ${firstPaint.window}`}
                        style={
                            {
                                "--window-x": windowX,
                                "--window-y": windowY,
                                "--lean": `${lean}deg`,
                                "--sun": `rgb(${start.sun.join(" ")})`,
                            } as CSSProperties
                        }
                    />
                    <canvas ref={canvasRef} />
                </div>
                <div className={styles.lamp} data-lamp />
                <div className={styles.stand}>
                    {screens.map(({ id, kind, card, isWide }, index) => {
                        const first = index === 0 ? "" : undefined;
                        return (
                            <div
                                key={id}
                                className={`${styles.place} ${kind === "work" || isWide ? styles.wide : ""}`}
                                data-place
                                data-right={index % 2 ? "" : undefined}
                                data-near={first}
                                data-shown={first}
                                data-on={first}>
                                <div className={styles.shadow} />
                                {index === 0 && (
                                    // The card itself is the real link, so this copy is only for people who can see it
                                    <div className={styles.hint} data-hint data-on="">
                                        <a href={otherSite.href} data-turns-site tabIndex={-1} aria-hidden>
                                            {otherSite.hint}
                                            <svg viewBox="0 0 56 90">
                                                <path pathLength="1" d="M20 86C62 78 62 20 4 14" />
                                                <path pathLength="1" d="M14 5 3 14l11 9" />
                                            </svg>
                                        </a>
                                    </div>
                                )}
                                <div className={styles.side}>
                                    {card ?? (
                                        <a
                                            href={otherSite.href}
                                            className={styles.prince}
                                            aria-label={otherSite.label}
                                            title={otherSite.label}
                                            data-turns-site
                                            onPointerMove={handleMove}
                                            onPointerLeave={(event) => tilt(event.currentTarget, 0, 0)}>
                                            <PrinceFace site={site} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <main>
                {screens.map(({ id, kind, words }, index) => (
                    <section key={id} id={id} data-screen className={styles.screen}>
                        <div
                            className={`${styles.words} ${styles[kind]}`}
                            data-words
                            data-right={index % 2 ? "" : undefined}
                            data-on={index === 0 ? "" : undefined}>
                            {words}
                        </div>
                    </section>
                ))}
            </main>
            <Dock site={site} items={menu} activeHref={activeHref} />
        </div>
    );
};
