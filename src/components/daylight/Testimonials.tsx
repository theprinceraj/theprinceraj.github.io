"use client";

import Image from "next/image";
import type { ClientQuote } from "@/content/home-content";
import { external } from "./external";
import { PickedCard, usePicker } from "./picking";
import { Suit } from "./Suit";
import { ExternalIcon } from "./words";
import styles from "./daylight.module.css";

const NEXT_AFTER_MS = 5500;

// One size everywhere, so the card reuses the pictures the buttons have already loaded
const Photo = ({ person }: { person: ClientQuote }) => <Image src={person.photo} alt="" sizes="384px" />;

const Person = ({ person: { name, role, href } }: { person: ClientQuote }) => {
    const icon = href && <ExternalIcon label="(LinkedIn, opens in a new tab)" />;
    const words = (
        <>
            <b>
                {name}
                {!role && icon}
            </b>
            {role && (
                <span>
                    {role}
                    {icon}
                </span>
            )}
        </>
    );
    return href ? (
        <a href={href} {...external(href)}>
            {words}
        </a>
    ) : (
        words
    );
};

/** A card with the person's photo, linked to their LinkedIn. Picking somebody else slides them in. */
export const TestimonialsCard = ({ people }: { people: ClientQuote[] }) => (
    <PickedCard id="people" data-pauses="people">
        {(index) => (
            <div className={`${styles.buildSide} ${styles.person}`}>
                <Photo person={people[index]} />
                <Person person={people[index]} />
                <Suit site="freelance" />
            </div>
        )}
    </PickedCard>
);

/** What the picked person said, in large type, and everyone's faces to pick from. */
export const TestimonialsWords = ({ title, people }: { title: string; people: ClientQuote[] }) => {
    const { rootRef, index: pickedIndex, pickerProps } = usePicker("people", people.length, NEXT_AFTER_MS);
    return (
        <div ref={rootRef} className={`${styles.builds} ${styles.voices}`} data-pauses="people">
            <h2>{title}</h2>
            <div className={styles.captions}>
                {people.map(({ name, role, text, href }, index) => (
                    <blockquote key={name} data-picked={index === pickedIndex ? "" : undefined}>
                        “{text}”
                        {/* The card shows this too, but only the words come up in reading and Tab order */}
                        <cite>
                            {href ? (
                                <a href={href} {...external(href)} className={`sr-only ${styles.source}`}>
                                    {[name, role].filter(Boolean).join(", ")}
                                    <ExternalIcon label="(LinkedIn, opens in a new tab)" />
                                </a>
                            ) : (
                                <span className="sr-only">{[name, role].filter(Boolean).join(", ")}</span>
                            )}
                        </cite>
                    </blockquote>
                ))}
            </div>
            <ul>
                {people.map((person, index) => (
                    <li key={person.name}>
                        <button type="button" aria-label={person.name} {...pickerProps(index)}>
                            <Photo person={person} />
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
