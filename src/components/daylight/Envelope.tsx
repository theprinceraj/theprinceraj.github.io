"use client";

import { FormEvent, KeyboardEvent, PointerEvent, ReactNode, useRef, useState } from "react";
import { PrinceFace } from "./cards";
import { Suit } from "./Suit";
import styles from "./daylight.module.css";

const FIRST_FIELD = "slip-need";
const FILL_BUTTON = "fill-slip";
const AFTER_SLIP = "copy-email";

const focusOn = (id: string) => document.getElementById(id)?.focus();

const NEEDS = ["an online store", "a SaaS product", "a backend", "help with AI and documents", "something else"];
const TIMINGS = ["as soon as possible", "in a month or two", "no rush"];

type CopyButtonProps = { text: string | (() => string); id?: string; children: ReactNode };

/** Copies text, and says for a moment whether it worked. */
export const CopyButton = ({ text, id, children }: CopyButtonProps) => {
    const [result, setResult] = useState<string>();
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(typeof text === "string" ? text : text());
            setResult("Copied");
        } catch {
            setResult("Couldn't copy");
        }
        setTimeout(() => setResult(undefined), 1600);
    };
    return (
        <button type="button" id={id} onClick={copy} aria-live="polite">
            {result ?? children}
        </button>
    );
};

/** The address as a button. The Tab key goes here after the slip. */
export const CopyEmailButton = ({ email }: { email: string }) => (
    <CopyButton id={AFTER_SLIP} text={email}>
        Copy email
    </CopyButton>
);

/** Focusing a field is what turns the envelope over, so this works like hovering it. */
export const FillSlipButton = () => (
    <button type="button" id={FILL_BUTTON} className={styles.solid} onClick={() => focusOn(FIRST_FIELD)}>
        Fill in the slip
    </button>
);

const readSlip = (form: HTMLFormElement) => {
    const answers = new FormData(form);
    const answer = (name: string) => String(answers.get(name) ?? "").trim();
    const business = answer("business");
    const also = answer("also");
    return {
        subject: `Project enquiry: ${answer("need")}`,
        text: [
            "Hi Prince,",
            `I need ${answer("need")}${business && ` for ${business}`}.\nTiming: ${answer("timing")}.`,
            also,
        ]
            .filter(Boolean)
            .join("\n\n"),
    };
};

/**
 * An envelope addressed to Prince. On a computer it turns over when hovered, to a slip that becomes an email.
 * On phones it is a link that starts the email. Which one it is, and the turning, are decided in the CSS.
 */
export const Envelope = ({ email, href }: { email: string; href: string }) => {
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const { subject, text } = readSlip(event.currentTarget);
        // Email links want both characters for a new line
        const body = encodeURIComponent(text.replaceAll("\n", "\r\n"));
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    };

    // The slip comes before every screen's words in the page, so Tab would otherwise go from here to the first screen
    const handleKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
        if (event.key !== "Tab") return;
        const { elements } = event.currentTarget;
        const isLeaving = event.target === elements[event.shiftKey ? 0 : elements.length - 1];
        if (!isLeaving) return;
        event.preventDefault();
        focusOn(event.shiftKey ? FILL_BUTTON : AFTER_SLIP);
    };

    // Touch screens have no hover, so a tap on the envelope focuses it, which turns it over
    const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === "mouse" || formRef.current?.contains(event.target as Node)) return;
        event.currentTarget.focus({ preventScroll: true });
    };

    return (
        <div className={styles.envelope} tabIndex={-1} onPointerUp={handlePointerUp}>
            <div className={styles.envelopeTurn}>
                {/* The words beside it have the same link as a button, so this one is only for tapping */}
                <a href={href} className={styles.envelopeFront} tabIndex={-1} aria-hidden>
                    <span className={styles.from}>
                        From
                        <br />
                        You
                    </span>
                    <svg className={styles.postmark} viewBox="0 0 40 40">
                        <circle cx="16" cy="20" r="12" />
                        <circle cx="16" cy="20" r="8" />
                        <path d="M28 14q3-3 6 0t6 0M29 20q3-3 6 0t5 0M28 26q3-3 6 0t6 0" />
                    </svg>
                    <span className={styles.stamp}>
                        <span>
                            <PrinceFace site="freelance" />
                        </span>
                    </span>
                    <span className={styles.address}>
                        <b>Prince Raj</b>
                        {email}
                    </span>
                </a>
                <form ref={formRef} className={styles.slip} onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
                    <h3>
                        What do you need?
                        <Suit site="freelance" />
                    </h3>
                    <label>
                        <span>I need</span>
                        <select id={FIRST_FIELD} name="need">
                            {NEEDS.map((need) => (
                                <option key={need}>{need}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        <span>For</span>
                        <input name="business" placeholder="your business" autoComplete="organization" />
                    </label>
                    <label>
                        <span>Ready</span>
                        <select name="timing">
                            {TIMINGS.map((timing) => (
                                <option key={timing}>{timing}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        <span>Also</span>
                        <input name="also" placeholder="anything I should know" autoComplete="off" />
                    </label>
                    <p>
                        <button type="submit" className={styles.solid}>
                            Write the email
                        </button>
                        <CopyButton text={() => (formRef.current ? readSlip(formRef.current).text : "")}>Copy text</CopyButton>
                    </p>
                </form>
            </div>
        </div>
    );
};
