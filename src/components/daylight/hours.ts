export type Site = "recruiter" | "freelance";
type RGB = [number, number, number];

type Hour = {
    wall: RGB;
    sun: RGB;
    /** How strongly the window light shows, 0 to 1 */
    glow: number;
    ink: RGB;
    /** Where the light falls: x (vw), y (svh), lean (deg) */
    window: [number, number, number];
    /** The card's shadow: x, y, blur (px), strength (0 to 1) */
    shadow: [number, number, number, number];
    /** Colour of paper in this light */
    tint: RGB;
    lamp: number;
};

// One day, dawn to night. Each screen of the page is one hour.
const DAY: Hour[] = [
    { wall: [206, 204, 217], sun: [255, 214, 196], glow: 0.85, ink: [34, 34, 52], window: [-6, 6, -20], shadow: [74, 6, 26, 0.2], tint: [246, 236, 240], lamp: 0 },
    { wall: [214, 219, 222], sun: [255, 243, 219], glow: 0.95, ink: [30, 36, 42], window: [2, 1, -13], shadow: [48, 20, 22, 0.24], tint: [252, 249, 243], lamp: 0 },
    { wall: [217, 225, 228], sun: [255, 253, 245], glow: 1, ink: [26, 36, 42], window: [9, -3, -5], shadow: [22, 34, 20, 0.26], tint: [255, 255, 253], lamp: 0 },
    { wall: [220, 226, 226], sun: [255, 255, 255], glow: 1, ink: [24, 34, 40], window: [15, -5, 3], shadow: [-8, 40, 18, 0.28], tint: [255, 255, 255], lamp: 0 },
    { wall: [226, 218, 200], sun: [255, 241, 199], glow: 1, ink: [48, 36, 26], window: [22, -1, 11], shadow: [-36, 32, 22, 0.26], tint: [255, 249, 233], lamp: 0 },
    { wall: [222, 164, 120], sun: [255, 208, 128], glow: 0.95, ink: [58, 26, 16], window: [29, 6, 19], shadow: [-84, 16, 26, 0.3], tint: [255, 232, 200], lamp: 0 },
    { wall: [112, 88, 124], sun: [255, 150, 122], glow: 0.42, ink: [255, 240, 236], window: [36, 14, 25], shadow: [-112, 6, 32, 0.34], tint: [236, 206, 214], lamp: 0.12 },
    { wall: [26, 31, 54], sun: [120, 146, 210], glow: 0.16, ink: [240, 238, 246], window: [40, 4, 16], shadow: [0, 58, 34, 0.55], tint: [255, 232, 204], lamp: 0.62 },
];

// Recruiters start at dawn, clients in the afternoon
const START: Record<Site, number> = { recruiter: 0, freelance: 4 };

export const hourOf = (site: Site, screen: number) => DAY[(START[site] + screen) % DAY.length];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rgb = (a: RGB, b: RGB, t: number) => `rgb(${a.map((value, n) => Math.round(mix(value, b[n], t))).join(" ")})`;
const isLight = (colour: RGB) => colour[0] > 128;

/** The light part-way between two hours. `turned` is true once the card has passed its edge. */
export const lightBetween = (from: Hour, to: Hour, t: number, turned: boolean) => {
    const nearest = turned ? to : from;
    // Text going from dark to light switches in one go, so it is never a muddy grey halfway
    const ink = isLight(from.ink) === isLight(to.ink) ? rgb(from.ink, to.ink, t) : rgb(nearest.ink, nearest.ink, 0);
    const shadow = from.shadow.map((value, n) => mix(value, to.shadow[n], t));
    return {
        sun: rgb(from.sun, to.sun, t),
        window: from.window.map((value, n) => mix(value, to.window[n], t)) as Hour["window"],
        css: {
            "--wall": rgb(from.wall, to.wall, t),
            "--ink": ink,
            "--tint": rgb(from.tint, to.tint, t),
            "--glow": `${mix(from.glow, to.glow, t)}`,
            "--lamp": `${mix(from.lamp, to.lamp, t)}`,
            "--shadow-x": `${shadow[0]}`,
            "--shadow-y": `${shadow[1]}`,
            // Whole pixels, so the browser can reuse the blurred shadow between frames
            "--shadow-blur": `${Math.round(shadow[2])}`,
            "--shade": `${shadow[3]}`,
        },
    };
};
