import { ExternalLink } from "lucide-react";
import { ReactNode } from "react";
import { HomeProject } from "@/content/home-content";
import { ScreenshotCard } from "./cards";
import type { Screen } from "./Daylight";
import { external } from "./external";
import styles from "./daylight.module.css";

type LinkItem = { label: string; href: string };

export const ExternalIcon = ({ label = "(opens in a new tab)" }: { label?: string }) => (
    <ExternalLink className={styles.externalIcon} aria-label={label} />
);

export const Links = ({ links, withIcons = false }: { links: LinkItem[]; withIcons?: boolean }) => (
    <p className={styles.links}>
        {links.map(({ label, href }) => (
            <a key={href} href={href} {...external(href)}>
                {label}
                {withIcons && <ExternalIcon />}
            </a>
        ))}
    </p>
);

/** The first button is the solid one. */
export const Buttons = ({ links, children }: { links: LinkItem[]; children?: ReactNode }) => (
    <p className={styles.buttons}>
        {links.map(({ label, href }, index) => (
            <a key={href} href={href} className={index === 0 ? styles.solid : undefined} {...external(href)}>
                {label}
            </a>
        ))}
        {children}
    </p>
);

export const Facts = ({ facts }: { facts: { label: string; value: ReactNode }[] }) => (
    <dl className={styles.facts}>
        {facts.map(({ label, value }) => (
            <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
            </div>
        ))}
    </dl>
);

export const Items = ({ title, children }: { title: string; children: ReactNode }) => (
    <>
        <h2 className={styles.title}>{title}</h2>
        <ul className={styles.items}>{children}</ul>
    </>
);

/** One screen per project. The first is #work. */
export const projectScreens = (projects: HomeProject[]): Screen[] =>
    projects.map(({ name, line, body, stack, image, links }, index) => ({
        id: index === 0 ? "work" : name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        kind: "work",
        card: <ScreenshotCard image={image} name={name} />,
        words: (
            <>
                <h2 className={styles.title}>{name}</h2>
                <p className={styles.lead}>{line}</p>
                {body && <p className={styles.note}>{body}</p>}
                {stack && <p className={styles.note}>{stack}</p>}
                <Links links={links} withIcons />
            </>
        ),
    }));
