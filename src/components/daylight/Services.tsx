"use client";

import type { Service } from "@/content/home-content";
import { drawings } from "./drawings";
import { usePicker, usePicking } from "./picking";
import { Suit } from "./Suit";
import styles from "./daylight.module.css";

// The drawings are finished by now and start over a second later
const NEXT_AFTER_MS = 6250;

/** A playing card that draws the picked service. Picking another turns it over. */
export const ServicesCard = ({ services }: { services: Service[] }) => {
    const { picked } = usePicking("services");
    return (
        <div className={styles.build} aria-hidden>
            <div className={styles.buildTurn} style={{ transform: `rotateY(${picked.turns * 180}deg)` }}>
                {picked.sides.map((index, side) => {
                    const Drawing = drawings[services[index].drawing];
                    return (
                        <div key={side} className={`${styles.buildSide} ${styles.drawing}`}>
                            <Suit site="freelance" />
                            {/* The side coming up starts its drawing over; the one turning away keeps going */}
                            <Drawing key={side === picked.turns % 2 ? picked.turns : picked.turns - 1} />
                            <Suit site="freelance" />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

/** The services in large type. Goes through them by itself until someone picks one. */
export const ServicesWords = ({ title, services, email }: { title: string; services: Service[]; email: string }) => {
    const { rootRef, index: pickedIndex, pickerProps } = usePicker("services", services.length, NEXT_AFTER_MS);
    return (
        <div ref={rootRef} className={styles.services} data-pauses="services">
            <h2>{title}</h2>
            <ul>
                {services.map(({ name }, index) => (
                    <li key={name}>
                        <button type="button" {...pickerProps(index)}>
                            {name}
                        </button>
                    </li>
                ))}
            </ul>
            <div className={styles.captions}>
                {services.map(({ name, body }, index) => (
                    <p key={name} data-picked={index === pickedIndex ? "" : undefined}>
                        {body}{" "}
                        <a href={`mailto:${email}?subject=${encodeURIComponent(name)}`} aria-label={`Email me about ${name}`}>
                            Email me about it
                        </a>
                    </p>
                ))}
            </div>
        </div>
    );
};
