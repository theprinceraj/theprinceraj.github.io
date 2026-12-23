import Image, { StaticImageData } from "next/image";
import heartPrince from "@/assets/images/card-prince-heart.webp";
import spadePrince from "@/assets/images/card-prince-spade.webp";
import { Site } from "./hours";
import { Suit } from "./Suit";
import styles from "./daylight.module.css";
import firstPaint from "./firstPaint.module.css";

const Half = ({ site }: { site: Site }) => (
    <span className={`${styles.half} ${site === "recruiter" ? styles.spadeHalf : styles.heartHalf}`}>
        <Image
            src={site === "recruiter" ? spadePrince : heartPrince}
            alt=""
            loading="eager"
            className={site === "recruiter" ? firstPaint.spade : firstPaint.heart}
            sizes="(min-width: 761px) 16vw, 32vw"
        />
        <span className={styles.index}>
            P<Suit site={site} />
        </span>
    </span>
);

/** The two-headed face card. The current site's head is the right way up. */
export const PrinceFace = ({ site }: { site: Site }) => (
    <span className={`${styles.face} ${site === "freelance" ? styles.upsideDown : ""}`}>
        <Half site="recruiter" />
        <Half site="freelance" />
    </span>
);

export const ScreenshotCard = ({ image, name }: { image: StaticImageData; name: string }) => (
    <Image src={image} alt={`Screenshot of ${name}`} loading="eager" sizes="(min-width: 761px) 41vw, 86vw" className={styles.shot} />
);

// Where the suits sit on a number card, as percentages
const PIPS: Record<number, [number, number][]> = {
    2: [[50, 23], [50, 77]],
    3: [[50, 21], [50, 50], [50, 79]],
    4: [[32, 25], [68, 25], [32, 75], [68, 75]],
    5: [[32, 25], [68, 25], [50, 50], [32, 75], [68, 75]],
    6: [[32, 23], [68, 23], [32, 50], [68, 50], [32, 77], [68, 77]],
};

/** A number card with one suit for each item in the list beside it. */
export const PipCard = ({ count, site }: { count: number; site: Site }) => (
    <div className={styles.pips} aria-hidden>
        {["", styles.corner].map((corner) => (
            <span key={corner} className={`${styles.index} ${corner}`}>
                {count}
                <Suit site={site} />
            </span>
        ))}
        {PIPS[count].map(([x, y]) => (
            <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%`, rotate: y > 50 ? "180deg" : undefined }}>
                <Suit site={site} />
            </i>
        ))}
    </div>
);

export const NumberCard = ({ value, label }: { value: string; label: string }) => (
    <div className={styles.number} data-long={value.length > 2 || undefined} aria-hidden>
        <b>{value}</b>
        <span>{label}</span>
    </div>
);
