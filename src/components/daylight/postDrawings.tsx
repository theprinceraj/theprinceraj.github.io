import type { ReactNode } from "react";
import styles from "./postDrawings.module.css";

const Sheet = ({ children }: { children: ReactNode }) => (
    <svg className={styles.sheet} viewBox="0 0 200 160" aria-hidden>
        {children}
    </svg>
);

/** Two requests pass through the same functions at once, and neither loses its name */
const Requests = () => (
    <Sheet>
        <path className={styles.lane} d="M20 60h160M20 100h160" />
        {[46, 88, 130].map((x) => (
            <rect key={x} className={styles.warm} x={x} y="34" width="28" height="92" rx="7" />
        ))}
        <g className={styles.requestA}>
            <circle className={styles.accent} cx="20" cy="60" r="13" />
            <text className={styles.onFill} x="20" y="65">
                A
            </text>
        </g>
        <g className={styles.requestB}>
            <circle className={styles.ink} cx="20" cy="100" r="13" />
            <text className={styles.onFill} x="20" y="105">
                B
            </text>
        </g>
    </Sheet>
);

const ROWS = [
    { y: 60, first: 50, second: 32 },
    { y: 88, first: 40, second: 42 },
    { y: 116, first: 46, second: 28 },
];

/** Other people's details show until the lock closes */
const Portal = () => (
    <Sheet>
        <rect x="12" y="16" width="176" height="128" rx="9" />
        <path d="M12 38h176" />
        <circle className={styles.ink} cx="24" cy="27" r="2" />
        <circle className={styles.ink} cx="33" cy="27" r="2" />
        {ROWS.map(({ y, first, second }) => (
            <g key={y}>
                <circle className={styles.soft} cx="34" cy={y} r="9" />
                <path className={styles.details} d={`M54 ${y - 4}h${first}M54 ${y + 6}h${second}`} />
                <path className={styles.hiddenDetails} d={`M56 ${y}h46`} />
            </g>
        ))}
        <path className={styles.shackle} d="M133 84V73a13 13 0 0 1 26 0v11" />
        <rect className={styles.accent} x="124" y="84" width="44" height="36" rx="7" />
        <circle className={styles.white} cx="146" cy="101" r="3.500" />
    </Sheet>
);

/** The short token runs out, and the long one renews it */
const Tokens = () => (
    <Sheet>
        <circle className={styles.faint} cx="52" cy="72" r="26" />
        <circle className={styles.shortToken} cx="52" cy="72" r="26" pathLength="100" transform="rotate(-90 52 72)" />
        <circle className={styles.longToken} cx="142" cy="72" r="38" />
        <path className={styles.renew} d="M100 72H84m6-6-6 6 6 6" />
        <text x="52" y="77">
            15 min
        </text>
        <text x="142" y="77">
            7 days
        </text>
        <text x="52" y="136">
            Access
        </text>
        <text x="142" y="136">
            Refresh
        </text>
    </Sheet>
);

const STEPS = [
    { label: "Order", x: 34, tick: styles.tick1 },
    { label: "Pay", x: 100, tick: styles.tick2 },
    { label: "Verify", x: 166, tick: styles.tick3 },
];

/** Each step is ticked off in turn */
const Payment = () => (
    <Sheet>
        <path className={styles.faint} d="M54 70h26M120 70h26" />
        <path className={`${styles.step} ${styles.step1}`} d="M54 70h26" />
        <path className={`${styles.step} ${styles.step2}`} d="M120 70h26" />
        {STEPS.map(({ label, x, tick }) => (
            <g key={label}>
                <circle className={styles.outlined} cx={x} cy="70" r="20" />
                <path className={`${styles.tick} ${tick}`} d={`M${x - 8} 70l6 6 11-12`} />
                <text x={x} y="116">
                    {label}
                </text>
            </g>
        ))}
    </Sheet>
);

/** A username switches on two bits */
const Bits = () => (
    <Sheet>
        <text className={styles.name} x="100" y="42">
            prince
        </text>
        <path className={styles.hash} pathLength="100" d="M92 50l-.500 46" />
        <path className={styles.hash} pathLength="100" d="M108 50l34.500 46" />
        {Array.from({ length: 10 }, (_, bit) => (
            <g key={bit}>
                {(bit === 4 || bit === 7) && (
                    <rect className={`${styles.accent} ${styles.bit}`} x={15 + bit * 17} y="98" width="17" height="24" />
                )}
                <rect x={15 + bit * 17} y="98" width="17" height="24" />
                <text className={styles.small} x={23.5 + bit * 17} y="138">
                    {bit}
                </text>
            </g>
        ))}
    </Sheet>
);

export const postDrawings = { requests: Requests, portal: Portal, tokens: Tokens, payment: Payment, bits: Bits };
export type PostDrawingName = keyof typeof postDrawings;
