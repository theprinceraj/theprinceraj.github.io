import { hourOf, lightBetween, Site } from "./hours";

const TURN_MS = 620;
// The cards start moving this far into the scroll between two screens, and have landed by MOVE_END
const MOVE_START = 0.2;
const MOVE_END = 0.8;
// How far a card slides to be off its side of the screen, and how far from the left ones the right ones hang, in screen widths
const SLIDE = 0.62;
const PHONE_SLIDE = 1.2;
const RIGHT_X = 0.46;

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
    const places = [...root.querySelectorAll<HTMLElement>("[data-place]")];
    const wall = canvas.closest<HTMLElement>("[data-room]") ?? root;
    const lamp = root.querySelector<HTMLElement>("[data-lamp]");
    const hint = root.querySelector<HTMLElement>("[data-hint]");
    const last = sections.length - 1;
    const context = canvas.getContext("2d");
    const picture = new Image();
    let position = 0;
    // The screen in view as the cards see it: they rest for a while at each one
    let shownAt = 0;
    const cardX = places.map(() => 0);
    let screenHeight = sections[0].offsetHeight;
    let focusBeforeLeaving: Element | null = null;
    let screen = -1;
    let leaving = false;
    let light = lightBetween(hourOf(site, 0), hourOf(site, 0), 0, false);
    let frame = 0;

    let room = { width: 0, isPhone: false };
    const measureRoom = () => {
        // The wall fills what is really on show, so it is never shorter than 100svh unless the browser has svh wrong
        root.style.removeProperty("--svh");
        if (wall.offsetHeight < sections[0].offsetHeight - 1) root.style.setProperty("--svh", `${wall.offsetHeight / 100}px`);
        room = { width: canvas.offsetWidth, isPhone: window.innerWidth <= 760 };
        canvas.width = Math.ceil(canvas.offsetWidth * LIGHT_SCALE);
        canvas.height = Math.ceil(canvas.offsetHeight * LIGHT_SCALE);
    };

    /** Lets words that don't fit on the screen scroll on their own */
    const measureWords = () =>
        words.forEach((element) => {
            const top = room.isPhone ? element.offsetTop : 0;
            element.toggleAttribute("data-outgrown", element.scrollHeight > sections[0].offsetHeight - top + 1);
        });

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

    const isRight = (index: number) => index % 2 === 1;
    const restX = (index: number) => (isRight(index) && !room.isPhone ? RIGHT_X * room.width : 0);

    const showOnly = (elements: HTMLElement[], index: number) =>
        elements.forEach((element, n) => element.toggleAttribute("data-on", n === index));

    const placeCard = (index: number, x: number) => {
        cardX[index] = x;
        places[index].style.transform = `translateX(${x}px)`;
    };

    /** Slides every card to where it belongs. `at` is the screen in view, and in between while they move. */
    const placeCards = (at: number, nearest: number) => {
        const isStill = prefersLessMotion();
        const slide = room.width * (room.isPhone ? PHONE_SLIDE : SLIDE);
        shownAt = at;
        places.forEach((place, index) => {
            const away = index - at;
            // The next card is laid out before it is seen, so its picture is ready
            place.toggleAttribute("data-near", Math.abs(away) <= 1);
            place.toggleAttribute("data-shown", isStill ? index === nearest : Math.abs(away) < 1);
            placeCard(index, restX(index) + (isStill ? 0 : (isRight(index) ? 1 : -1) * Math.min(1, Math.abs(away)) * slide));
        });
        showOnly(places, nearest);
    };

    const placeWords = (at: number, nearest: number) => {
        const isStill = prefersLessMotion();
        // On phones all the words share one spot under the card, so they move less and one is gone before the next shows
        const rise = screenHeight * (room.isPhone ? 0.16 : 1);
        const fade = room.isPhone ? 2.3 : 1.8;
        words.forEach((element, index) => {
            const away = clamp(index - at, -1, 1);
            element.style.setProperty("--here", `${isStill ? Number(index === nearest) : clamp(1 - Math.abs(away) * fade)}`);
            element.style.translate = isStill ? "" : `0 ${away * rise}px`;
        });
        showOnly(words, nearest);
    };

    /** Turns the card over, from 0 (this site) to 1 (the other one). The cards swap at 0.5, when it is edge-on. */
    const turnCard = (progress: number) => {
        const eased = ease(progress);
        const degrees = (progress >= 0.5 ? eased - 1 : eased) * 180;
        setVariables({
            "--turn": `${degrees}deg`,
            "--lift": `${Math.sin(progress * Math.PI)}`,
            "--squash": `${Math.max(0.05, Math.abs(Math.cos((degrees * Math.PI) / 180)))}`,
        });
    };

    const paint = () => {
        if (leaving) return;
        position = clamp(window.scrollY / screenHeight, 0, last);
        const from = Math.floor(position);
        const to = Math.min(from + 1, last);
        const moved = ease(clamp((position - from - MOVE_START) / (MOVE_END - MOVE_START)));
        const isPastHalf = moved >= 0.5;
        const nearest = isPastHalf ? to : from;

        showLight(lightBetween(hourOf(site, from), hourOf(site, to), position - from, isPastHalf));
        placeCards(from + moved, nearest);
        placeWords(from + moved, nearest);
        if (lamp) lamp.style.translate = `calc(-50% + ${restX(from) + (restX(to) - restX(from)) * moved}px) -50%`;
        hint?.toggleAttribute("data-on", position < MOVE_START);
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
        // The other site opens with the prince on the left. A prince goes there while it turns, and any other card turns into one.
        const isPrince = !!places[screen].querySelector("[data-turns-site]");
        const startX = cardX[screen];
        const startAt = shownAt;
        const start = performance.now();
        const step = (now: number) => {
            const t = clamp((now - start) / TURN_MS);
            showLight(lightBetween(from, to, ease(t), t >= 0.5));
            const showing = !isPrince && t >= 0.5 ? 0 : screen;
            if (!isPrince) turnCard(t);
            // A card caught on its way in or out carries on out
            placeCards(showing === screen ? startAt + (screen - startAt) * ease(t) : 0, showing);
            placeCard(showing, startX * (1 - ease(t)));
            if (t < 1) frame = requestAnimationFrame(step);
            else window.location.assign(href);
        };
        frame = requestAnimationFrame(step);
    };

    // Coming back through the browser's page cache would otherwise show the card still turned over
    const reset = (event: PageTransitionEvent) => {
        if (!event.persisted) return;
        cancelAnimationFrame(frame);
        leaving = false;
        delete root.dataset.leaving;
        turnCard(0);
        paint();
    };

    // Turning a phone sideways changes the height of every screen, so go back to the one that was showing
    const resize = () => {
        measureRoom();
        measureWords();
        const height = sections[0].offsetHeight;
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

    // Tabbing into a screen that isn't showing yet, or is still on its way, scrolls to it
    const followFocus = (event: FocusEvent) => {
        const isReturning = event.target === focusBeforeLeaving;
        focusBeforeLeaving = null;
        if (isReturning) return;
        const index = sections.findIndex((section) => section.contains(event.target as Node));
        // A press on a button that is on its way shouldn't move it from under the pointer
        const isOnItsWay = Math.abs(position - index) > MOVE_START && (event.target as Element).matches(":focus-visible");
        if (index >= 0 && (index !== screen || isOnItsWay)) sections[index].scrollIntoView({ behavior: "instant" });
    };

    picture.onload = drawLight;
    picture.src = lightSrc;
    // The page may have opened partway down, before the height was corrected. A link to a screen may still be scrolling there.
    const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const linked = navigation?.type === "navigate" ? sections.findIndex(({ id }) => `#${id}` === location.hash) : -1;
    position = linked >= 0 ? linked : clamp(window.scrollY / screenHeight, 0, last);
    resize();
    // An in-app browser can resize the page without telling the window
    const roomObserver = new ResizeObserver(resize);
    roomObserver.observe(wall);
    // Picking a service, build or quote changes how tall its words are
    const wordsObserver = new ResizeObserver(() => requestAnimationFrame(measureWords));
    words.forEach((element) => wordsObserver.observe(element));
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
            roomObserver.disconnect();
            wordsObserver.disconnect();
            window.removeEventListener("scroll", paint);
            window.removeEventListener("resize", resize);
            window.removeEventListener("blur", rememberFocus);
            window.removeEventListener("pageshow", reset);
            root.removeEventListener("focusin", followFocus);
            document.body.style.backgroundColor = "";
        },
    };
};
