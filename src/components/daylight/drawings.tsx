import type { ReactNode } from "react";
import styles from "./drawings.module.css";

const Sheet = ({ children }: { children: ReactNode }) => (
    <svg className={styles.sheet} viewBox="0 0 160 200" aria-hidden>
        {children}
    </svg>
);

const TEE = "M68 66l-14 9 6 11 7-4v28h26V82l7 4 6-11-14-9c-3 6-15 6-18 0Z";

/** A shirt is added to the bag */
const Store = () => (
    <Sheet>
        <rect x="18" y="6" width="124" height="188" rx="14" />
        <path d="M18 34h124M32 134h50M32 146h32" />
        <rect className={styles.soft} x="30" y="17" width="34" height="6" rx="3" />
        <rect className={styles.soft} x="104" y="131" width="24" height="8" rx="4" />
        <rect className={styles.soft} x="32" y="46" width="96" height="76" rx="8" />
        <path className={styles.redLine} d={TEE} />
        <g className={styles.press}>
            <rect className={styles.solid} x="32" y="160" width="96" height="22" rx="8" />
            <path className={styles.onSolid} d="M68 171h24" />
        </g>
        <circle className={styles.ripple} cx="80" cy="171" r="13" />
        <g className={styles.bump}>
            <path d="M114.500 16h15l1.500 12h-18ZM118.500 16v-1.500a3.500 3.500 0 0 1 7 0V16" />
        </g>
        <circle className={`${styles.red} ${styles.badge}`} cx="131" cy="14" r="5" />
        <g className={styles.flyAcross}>
            <g className={styles.flyUp}>
                <path className={`${styles.red} ${styles.flyShrink}`} d={TEE} />
            </g>
        </g>
    </Sheet>
);

const BARS = [22, 34, 27, 46, 38];

/** A dashboard fills in, then a setting is switched on */
const Dashboard = () => (
    <Sheet>
        <rect x="10" y="22" width="140" height="156" rx="12" />
        <path d="M10 47h140M24 166h112" />
        {[23, 32, 41].map((x) => (
            <circle key={x} className={styles.ink} cx={x} cy="34.500" r="2.200" />
        ))}
        <rect className={styles.soft} x="115" y="28.500" width="23" height="12" rx="6" />
        <rect className={`${styles.red} ${styles.switchOn}`} x="115" y="28.500" width="23" height="12" rx="6" />
        <circle className={`${styles.knob} ${styles.switchKnob}`} cx="132" cy="34.500" r="4" />
        <rect className={styles.soft} x="22" y="58" width="116" height="46" rx="7" />
        <path
            className={`${styles.redLine} ${styles.draw}`}
            pathLength="1"
            d="M32 92c10 0 14-13 24-12s16 10 26 0 16-15 26-9 14 1 19-6"
        />
        <circle className={`${styles.red} ${styles.drawEnd}`} cx="127" cy="65" r="4.500" />
        {BARS.map((height, index) => (
            <rect
                key={height}
                className={`${index === 3 ? styles.red : styles.mid} ${styles.bar}`}
                style={{ animationDelay: `calc(var(--wait) + ${index * 0.11}s)` }}
                x={30 + index * 21.5}
                y={164.5 - height}
                width="14"
                height={height}
                rx="2.500"
            />
        ))}
    </Sheet>
);

/** A request comes in, gets checked, then reaches payments, notifications and the database */
const Backend = () => (
    <Sheet>
        <rect x="52" y="8" width="56" height="34" rx="7" />
        <path d="M52 19h56M62 27.500h36M62 34.500h20" />
        <circle className={styles.ink} cx="60" cy="13.800" r="1.700" />
        <circle className={styles.ink} cx="67" cy="13.800" r="1.700" />
        <path className={styles.wire} d="M80 42v32M60 94H38M100 94h22M80 114v33" />
        <rect x="60" y="74" width="40" height="40" rx="10" />
        <path className={`${styles.redLine} ${styles.approve}`} pathLength="1" d="M70.500 94.500l6.500 7 12.500-14" />
        <rect x="6" y="80" width="32" height="28" rx="6" />
        <path d="M6 90h32M13 100h8" />
        <rect x="122" y="80" width="32" height="28" rx="6" />
        <path d="M131 98h14c-2-2-2.500-4-2.500-7a4.500 4.500 0 0 0-9 0c0 3-.5 5-2.500 7ZM136.500 102h3" />
        <path className={`${styles.redSoft} ${styles.stored}`} d="M54 170c0 9 52 9 52 0v16c0 9-52 9-52 0Z" />
        <ellipse cx="80" cy="154" rx="26" ry="7" />
        <path d="M54 154v32c0 9 52 9 52 0v-32M54 170c0 9 52 9 52 0" />
        <circle className={`${styles.red} ${styles.arrive}`} cx="37" cy="81" r="5" />
        <circle className={`${styles.red} ${styles.arrive}`} cx="153" cy="81" r="5" />
        <circle className={`${styles.red} ${styles.request}`} cx="80" cy="42" r="4.500" />
        <circle className={`${styles.red} ${styles.toLeft}`} cx="60" cy="94" r="4.500" />
        <circle className={`${styles.red} ${styles.toRight}`} cx="100" cy="94" r="4.500" />
        <circle className={`${styles.red} ${styles.toStore}`} cx="80" cy="114" r="4.500" />
    </Sheet>
);

// The amounts on the page: where each one is, and how far down its row in the table is
const AMOUNTS = [
    { y: 62, drop: 82 },
    { y: 78, drop: 86 },
    { y: 94, drop: 90 },
];

/** A page is scanned and its amounts drop into a table */
const Documents = () => (
    <Sheet>
        <path d="M43 6h52l28 28v72a6 6 0 0 1-6 6H43a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6ZM95 6v22a6 6 0 0 0 6 6h22" />
        <path d="M49 28h30M49 44h36M49 62h26M49 78h20M49 94h26" />
        <rect x="24" y="134" width="112" height="60" rx="8" />
        <path d="M24 154h112M24 174h112M80 134v60M35 144h26M35 164h20M35 184h26" />
        {AMOUNTS.map(({ y, drop }, index) => {
            const animationDelay = `calc(var(--wait) + ${index * 0.36}s)`;
            return (
                <g key={y}>
                    <rect className={styles.soft} x="91" y={y - 3.5} width="20" height="7" rx="3.500" />
                    <rect
                        className={`${styles.red} ${styles.found}`}
                        style={{ animationDelay }}
                        x="91"
                        y={y - 3.5}
                        width="20"
                        height="7"
                        rx="3.500"
                    />
                    <rect
                        className={`${styles.red} ${styles.drop}`}
                        style={{ animationDelay, ["--drop" as string]: `${drop}px` }}
                        x="91"
                        y={y - 3.5}
                        width="20"
                        height="7"
                        rx="3.500"
                    />
                </g>
            );
        })}
        <g className={styles.scan}>
            <rect className={styles.redSoft} x="30" y="0" width="100" height="14" />
            <path className={styles.redLine} d="M28 14h104" />
        </g>
    </Sheet>
);

export const drawings = { store: Store, dashboard: Dashboard, backend: Backend, documents: Documents };
export type DrawingName = keyof typeof drawings;
