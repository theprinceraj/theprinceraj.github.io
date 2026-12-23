"use client";

import type { Service } from "@/content/home-content";
import { drawings } from "./drawings";
import { PickedCard, usePicker } from "./picking";
import { Suit } from "./Suit";
import styles from "./daylight.module.css";

// The drawings are finished by now and start over a second later
const NEXT_AFTER_MS = 6250;

/** A playing card that draws the picked service. Picking another slides it in, and its drawing starts. */
export const ServicesCard = ({ services }: { services: Service[] }) => (
    <PickedCard id="services" aria-hidden>
        {(index) => {
            const Drawing = drawings[services[index].drawing];
            return (
                <div className={`${styles.buildSide} ${styles.drawing}`}>
                    <Suit site="freelance" />
                    <Drawing />
                    <Suit site="freelance" />
                </div>
            );
        }}
    </PickedCard>
);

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
