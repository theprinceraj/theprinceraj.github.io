"use client";

import { X } from "lucide-react";
import { CSSProperties, PointerEvent, ReactNode, useEffect, useRef, useState } from "react";
import { external } from "./external";
import { prefersLessMotion } from "./engine";
import { Site } from "./hours";
import { Suit } from "./Suit";
import styles from "./daylight.module.css";

export type DockItem = { label: string; href: string; icon: ReactNode };

const REACH = 130;
const GROWTH = 0.42;

/** The menu: a small card that turns over and deals out a card for each link. Behaviour follows Magic UI's Dock (MIT). */
export const Dock = ({ site, items, activeHref }: { site: Site; items: DockItem[]; activeHref?: string }) => {
    const [open, setOpen] = useState(false);
    const navRef = useRef<HTMLElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        if (!open) return;
        const closeOutside = (event: Event) => {
            if (!navRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            setOpen(false);
            buttonRef.current?.focus();
        };
        // Not "click": iPhones often skip it for taps on plain text or background
        document.addEventListener("pointerdown", closeOutside);
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.removeEventListener("pointerdown", closeOutside);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [open]);

    const setSizes = (sizeOf: (card: HTMLElement) => number) =>
        [...(listRef.current?.children ?? [])].forEach((card) =>
            (card as HTMLElement).style.setProperty("--size", `${sizeOf(card as HTMLElement)}`),
        );

    // Cards near the pointer grow, the way the macOS dock does
    const handleMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || prefersLessMotion()) return;
        setSizes((card) => {
            const box = card.getBoundingClientRect();
            const distance = Math.abs(event.clientX - (box.x + box.width / 2));
            return 1 + GROWTH * Math.max(0, 1 - distance / REACH);
        });
    };

    return (
        <nav ref={navRef} aria-label="Menu" className={styles.dock} data-open={open || undefined}>
            <button
                ref={buttonRef}
                type="button"
                aria-expanded={open}
                aria-controls="dock-links"
                aria-label={open ? "Close menu" : "Menu"}
                onClick={() => setOpen(!open)}>
                <span className={styles.cast} />
                <span className={styles.dockTurn}>
                    <span>
                        <Suit site={site} />
                        Menu
                    </span>
                    <span>
                        <X aria-hidden />
                        Close
                    </span>
                </span>
            </button>
            <ul ref={listRef} id="dock-links" inert={!open} onPointerMove={handleMove} onPointerLeave={() => setSizes(() => 1)}>
                {items.map(({ label, href, icon }, index) => (
                    <li key={label} style={{ "--from-end": items.length - 1 - index } as CSSProperties}>
                        <span className={styles.cast} />
                        <a
                            href={href}
                            aria-current={href === activeHref ? "location" : undefined}
                            onClick={() => setOpen(false)}
                            {...external(href)}>
                            {icon}
                            <span>{label}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};
