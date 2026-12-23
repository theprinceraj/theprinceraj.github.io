import { hourOf, lightBetween, Site } from "./hours";

const TURN_MS = 620;
// The card starts turning this far into the scroll between two screens, and has landed by TURN_END
const TURN_START = 0.24;
const TURN_END = 0.76;

// The light is soft, so it is drawn small and stretched to fill the room
const LIGHT_SCALE = 1 / 3;

const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const ease = (t: number) => t * t * (3 - 2 * t);
export const prefersLessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Options = {
    root: HTMLElement;
    canvas: HTMLCanvasElement;
    lightSrc: string;
    site: Site;
    onScreen: (index: number) => void;
};

/** Ties the scroll position to the time of day and the card. Writes to the DOM directly, because it runs on every frame. */
export const startDaylight = ({ root, canvas, lightSrc, site, onScreen }: Options) => {
    const sections = [...root.querySelectorAll<HTMLElement>("[data-screen]")];
    const words = [...root.querySelectorAll<HTMLElement>("[data-words]")];
    const sides = [...root.querySelectorAll<HTMLElement>("[data-side]")];
    const hint = root.querySelector<HTMLElement>("[data-hint]");
    const last = sections.length - 1;
    const context = canvas.getContext("2d");
    const picture = new Image();
    let position = 0;
    let screenHeight = sections[0].offsetHeight;
    let focusBeforeLeaving: Element | null = null;
    let screen = -1;
    let leaving = false;
    let light = lightBetween(hourOf(site, 0), hourOf(site, 0), 0, false);
    let frame = 0;

    let room = { width: 0, isPhone: false };
    const measureRoom = () => {
        room = { width: canvas.offsetWidth, isPhone: window.innerWidth <= 760 };
        canvas.width = Math.ceil(canvas.offsetWidth * LIGHT_SCALE);
        canvas.height = Math.ceil(canvas.offsetHeight * LIGHT_SCALE);
    };

    /** Slants the picture of the window across the wall. Moving a large slanted layer with CSS is several times slower. */
    const drawLight = () => {
        if (!context || !picture.complete || !picture.naturalWidth) return;
        const [x, y, lean] = light.window;
        const width = room.width * (room.isPhone ? 1.2 : 0.58);
        const height = screenHeight * (room.isPhone ? 0.66 : 0.96);
        const left = (room.width * (room.isPhone ? x * 1.1 - 26 : x - 8)) / 100;
        const slant = (degrees: number) => Math.tan((degrees * Math.PI) / 180);
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.globalCompositeOperation = "source-over";
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.scale(LIGHT_SCALE, LIGHT_SCALE);
        context.transform(1, slant(lean * -0.42), slant(lean), 1, left, (screenHeight * y) / 100);
        context.drawImage(picture, width * -0.05, height * -0.0375, width * 1.1, height * 1.075);
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.globalCompositeOperation = "source-in";
        context.fillStyle = light.sun;
        context.fillRect(0, 0, canvas.width, canvas.height);
        canvas.dataset.lit = "";
    };

    const setVariables = (variables: Record<string, string>) => {
        for (const [name, value] of Object.entries(variables)) root.style.setProperty(name, value);
    };

    /** Until the canvas is lit, the copy of the light in the page has to match the hour too: a page can open partway down. */
    const placeFirstLight = () => {
        const firstLight = canvas.previousElementSibling;
        if (canvas.dataset.lit !== undefined || !(firstLight instanceof HTMLElement)) return;
        const [x, y, lean] = light.window;
        const values = { "--window-x": `${x}`, "--window-y": `${y}`, "--lean": `${lean}deg`, "--sun": light.sun };
        for (const [name, value] of Object.entries(values)) firstLight.style.setProperty(name, value);
    };

    const showLight = (next: typeof light) => {
        light = next;
        setVariables(light.css);
        document.body.style.backgroundColor = light.css["--wall"];
        placeFirstLight();
        drawLight();
    };

    const showOnly = (elements: HTMLElement[], index: number) =>
        elements.forEach((element, n) => element.toggleAttribute("data-on", n === index));

    /** Turns the card, from 0 (this side) to 1 (the next side). The sides swap at 0.5, when it is edge-on. */
    const turnCard = (progress: number) => {
        const eased = ease(progress);
        const degrees = prefersLessMotion() ? 0 : (progress >= 0.5 ? eased - 1 : eased) * 180;
        setVariables({
            "--turn": `${degrees}deg`,
            "--lift": `${Math.sin(progress * Math.PI)}`,
            "--squash": `${Math.max(0.05, Math.abs(Math.cos((degrees * Math.PI) / 180)))}`,
        });
    };

    const showSide = (index: number) => {
        root.toggleAttribute("data-wide", sides[index].dataset.side === "wide");
        showOnly(sides, index);
    };

    const paint = () => {
        if (leaving) return;
        position = clamp(window.scrollY / screenHeight, 0, last);
        const from = Math.floor(position);
        const to = Math.min(from + 1, last);
        const progress = from === to ? 0 : clamp((position - from - TURN_START) / (TURN_END - TURN_START));
        const turned = progress >= 0.5;
        const nearest = turned ? to : from;

        showLight(lightBetween(hourOf(site, from), hourOf(site, to), position - from, turned));
        turnCard(progress);
        showSide(nearest);
        showOnly(words, progress > 0.3 && progress < 0.7 ? -1 : nearest);
        // Its arrow points at the first card, so it goes as soon as that card moves
        hint?.toggleAttribute("data-on", position < TURN_START);
        if (nearest !== screen) {
            screen = nearest;
            onScreen(nearest);
        }
    };

    /** Turns the card over while the light moves to the other site's first hour, then opens that site. */
    const leaveTo = (href: string) => {
        if (leaving) return;
        leaving = true;
        root.dataset.leaving = "";
        const from = hourOf(site, Math.round(position));
        const to = hourOf(site === "recruiter" ? "freelance" : "recruiter", 0);
        // Any other card first turns into the prince on the first screen, which is what the other site opens with
        const isPrince = !!sides[screen].querySelector("[data-turns-site]");
        const start = performance.now();
        const step = (now: number) => {
            const t = clamp((now - start) / TURN_MS);
            showLight(lightBetween(from, to, ease(t), t >= 0.5));
            if (!isPrince) {
                turnCard(t);
                if (t >= 0.5) showSide(0);
            }
            if (t < 1) frame = requestAnimationFrame(step);
            else window.location.assign(href);
        };
        frame = requestAnimationFrame(step);
    };

    // Coming back through the browser's page cache would otherwise show the card still turned over
    const reset = (event: PageTransitionEvent) => {
        if (!event.persisted) return;
        leaving = false;
        delete root.dataset.leaving;
        paint();
    };

    // Turning a phone sideways changes the height of every screen, so go back to the one that was showing
    const resize = () => {
        const height = sections[0].offsetHeight;
        measureRoom();
        if (height !== screenHeight) {
            const target = position * height;
            screenHeight = height;
            window.scrollTo({ top: target, behavior: "instant" });
        }
        paint();
    };

    // Coming back from another tab focuses the last link again, which is not someone tabbing to it
    const rememberFocus = () => {
        focusBeforeLeaving = document.activeElement;
    };

    // Tabbing into a screen that isn't showing yet scrolls to it
    const followFocus = (event: FocusEvent) => {
        const isReturning = event.target === focusBeforeLeaving;
        focusBeforeLeaving = null;
        if (isReturning) return;
        const index = sections.findIndex((section) => section.contains(event.target as Node));
        if (index >= 0 && index !== screen) sections[index].scrollIntoView({ behavior: "instant" });
    };

    picture.onload = drawLight;
    picture.src = lightSrc;
    measureRoom();
    paint();
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("blur", rememberFocus);
    window.addEventListener("pageshow", reset);
    root.addEventListener("focusin", followFocus);

    return {
        leaveTo,
        stop: () => {
            cancelAnimationFrame(frame);
            picture.onload = null;
            window.removeEventListener("scroll", paint);
            window.removeEventListener("resize", resize);
            window.removeEventListener("blur", rememberFocus);
            window.removeEventListener("pageshow", reset);
            root.removeEventListener("focusin", followFocus);
            document.body.style.backgroundColor = "";
        },
    };
};
