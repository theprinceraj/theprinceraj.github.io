import { Site } from "./hours";
import styles from "./daylight.module.css";

const SPADE = "M12 2C9 7 3 10 3 15a4.5 4.5 0 0 0 7.7 3.2C10.5 20 9.7 21.3 8.5 22h7c-1.2-.7-2-2-2.2-3.8A4.5 4.5 0 0 0 21 15c0-5-6-8-9-13Z";
const HEART = "M12 21C7 16.5 2.5 13 2.5 8.3A5 5 0 0 1 12 6a5 5 0 0 1 9.5 2.3C21.5 13 17 16.5 12 21Z";

/** Spades for recruiters, hearts for clients. */
export const Suit = ({ site }: { site: Site }) => (
    <svg className={styles.suit} viewBox="0 0 24 24" aria-hidden>
        <path d={site === "recruiter" ? SPADE : HEART} />
    </svg>
);
