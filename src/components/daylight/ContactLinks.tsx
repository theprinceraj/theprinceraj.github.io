import { RefreshCw } from "lucide-react";
import { socialProfiles } from "@/content/site-content";
import { BrandLogo } from "./BrandLogo";
import { external } from "./external";
import styles from "./daylight.module.css";

type Props = {
    /** Pages of this site */
    pages?: { label: string; href: string }[];
    /** The other site. Opens by turning the card over. */
    otherSite: { label: string; href: string };
};

export const ContactLinks = ({ pages = [], otherSite }: Props) => (
    <p className={`${styles.links} ${styles.contactLinks}`}>
        {socialProfiles.map(({ title, href }) => (
            <a key={title} href={href} aria-label={`${title} (opens in a new tab)`} title={title} {...external(href)}>
                <BrandLogo name={title} className={styles.brand} />
            </a>
        ))}
        {pages.map(({ label, href }) => (
            <a key={href} href={href}>
                {label}
            </a>
        ))}
        <a href={otherSite.href} data-turns-site>
            {otherSite.label}
            <RefreshCw className={styles.swapIcon} aria-hidden />
        </a>
    </p>
);
