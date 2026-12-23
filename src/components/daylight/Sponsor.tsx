"use client";

import { ReactNode } from "react";
import GithubIcon from "@/assets/icons/toolbox/github.svg";
import { sponsorLinks } from "@/content/site-content";
import { PrinceFace } from "./cards";
import { external } from "./external";
import type { Site } from "./hours";
import { PickingProvider, usePicker, usePicking } from "./picking";
import { StillPage } from "./StillPage";
import { Suit } from "./Suit";
import { ExternalIcon } from "./words";
import styles from "./sponsor.module.css";

const CARD = "ways";
const NEXT_AFTER_MS = 4200;

type Way = { name: string; details: string; href: string; suit: Site; mark: ReactNode };

const ways: Way[] = [
    {
        name: "GitHub Sponsors",
        details: "Monthly or one-time. Best if you're outside India.",
        href: sponsorLinks.github,
        suit: "recruiter",
        mark: <GithubIcon aria-hidden />,
    },
    {
        name: "Razorpay",
        details: "UPI, cards, net banking or wallets. Quickest in India.",
        href: sponsorLinks.razorpay,
        suit: "freelance",
        mark: "₹",
    },
];

const WayFace = ({ way: { suit, mark } }: { way: Way }) => (
    <span className={styles.way} data-suit={suit}>
        <span className={styles.mark}>{mark}</span>
        <Suit site={suit} />
        <Suit site={suit} />
    </span>
);

/** The face card first, then a card for each way to pay. Pointing at one turns to it. */
const Card = () => {
    const { picked } = usePicking(CARD);
    return (
        <div className={styles.card} aria-hidden>
            <div className={styles.turn} style={{ transform: `rotateY(${picked.turns * 180}deg)` }}>
                {picked.sides.map((index, side) => (
                    <div key={side} className={styles.side}>
                        {index ? <WayFace way={ways[index - 1]} /> : <PrinceFace site="recruiter" />}
                    </div>
                ))}
            </div>
        </div>
    );
};

const Words = () => {
    const { rootRef, index: pickedIndex, pickerProps } = usePicker(CARD, ways.length + 1, NEXT_AFTER_MS);
    return (
        <div ref={rootRef}>
            <h1>Help me keep building in the open</h1>
            <p className={styles.why}>
                I build free, open-source tools and write about what I learn. If something I made saved you time, a
                sponsorship helps me spend more of mine on it.
            </p>
            <ul className={styles.ways} data-pauses={CARD}>
                {ways.map(({ name, details, href }, i) => {
                    // The first side is the face card
                    const { onClick: take, onPointerMove, onPointerLeave } = pickerProps(i + 1);
                    return (
                        <li key={name}>
                            <a
                                href={href}
                                {...external(href)}
                                data-picked={i + 1 === pickedIndex ? "" : undefined}
                                // Only for keyboards: a link clicked earlier gets focus back when its window does
                                onFocus={(event) => event.currentTarget.matches(":focus-visible") && take()}
                                onPointerMove={onPointerMove}
                                onPointerLeave={onPointerLeave}>
                                <b>
                                    {name}
                                    <ExternalIcon />
                                </b>
                                {details}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export const Sponsor = () => (
    <StillPage site="recruiter" time="afternoon">
        <main>
            <PickingProvider>
                <section className={styles.columns}>
                    <Card />
                    <Words />
                </section>
            </PickingProvider>
        </main>
    </StillPage>
);
