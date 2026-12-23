"use client";

import { ComponentProps, createContext, PointerEvent, ReactNode, use, useEffect, useEffectEvent, useRef, useState } from "react";
import { prefersLessMotion } from "./engine";
import styles from "./daylight.module.css";

// Passing over a button on the way to another one doesn't pick it
const HOVER_MS = 90;
// Until the card is edge-on, about this long into a turn, its new side can't be seen yet
const UNSEEN_MS = 200;
const CHECK_MS = 250;
// More than anyone can pick while one item is still sliding in
const MOST_LAYERS = 6;

type Picked = {
    index: number;
    /** Half turns so far. Even shows the front of the card, odd the back. */
    turns: number;
    /** Which item is on the front and on the back */
    sides: [number, number];
    turnedAt: number;
};

const FIRST: Picked = { index: 0, turns: 0, sides: [0, 0], turnedAt: -Infinity };

type Picking = { picks: Record<string, Picked>; pick: (id: string, index: number) => void };

const PickingContext = createContext<Picking | null>(null);

/** `id` names one card and its words, so a page can have several pairs. */
export const usePicking = (id: string) => {
    const picking = use(PickingContext);
    if (!picking) throw new Error("A card and words that share a pick need a PickingProvider around them");
    return { picked: picking.picks[id] ?? FIRST, pick: (index: number) => picking.pick(id, index) };
};

/** Shares the picked item between the card and the words, which sit in different parts of the page. */
export const PickingProvider = ({ children }: { children: ReactNode }) => {
    const [picks, setPicks] = useState<Record<string, Picked>>({});

    const pick = (id: string, index: number) => {
        const now = performance.now();
        setPicks((all) => {
            const was = all[id] ?? FIRST;
            if (was.index === index) return all;
            // A pick right after another changes the side that is on its way, rather than turning again
            const isTurning = now - was.turnedAt < UNSEEN_MS;
            const turns = isTurning ? was.turns : was.turns + 1;
            const next: Picked = {
                index,
                turns,
                sides: turns % 2 ? [was.sides[0], index] : [index, was.sides[1]],
                turnedAt: isTurning ? was.turnedAt : now,
            };
            return { ...all, [id]: next };
        });
    };

    return <PickingContext value={{ picks, pick }}>{children}</PickingContext>;
};

type PickedCardProps = Omit<ComponentProps<"div">, "children"> & { id: string; children: (index: number) => ReactNode };

/** A card that stays where it is while the picked item slides in over the one before. */
export const PickedCard = ({ id, children, ...props }: PickedCardProps) => {
    const { index } = usePicking(id).picked;
    // The newest is on top. The ones below only stay until it covers them.
    const [layers, setLayers] = useState([{ serial: 0, index, isSliding: false }]);
    const top = layers[layers.length - 1];
    if (top.index !== index) {
        const isSliding = !prefersLessMotion();
        const next = { serial: top.serial + 1, index, isSliding };
        setLayers(isSliding ? [...layers, next].slice(-MOST_LAYERS) : [next]);
    }

    // Once landed it no longer has the animation, or coming back to its screen would play it again
    const land = (serial: number) =>
        setLayers((all) =>
            all
                .filter((layer) => layer.serial >= serial)
                .map((layer) => (layer.serial === serial ? { ...layer, isSliding: false } : layer)),
        );

    return (
        <div className={styles.build} {...props}>
            {layers.map((layer) => (
                <div
                    key={layer.serial}
                    className={styles.layer}
                    data-slides={layer.isSliding ? "" : undefined}
                    inert={layer !== top}
                    // The drawings inside have animations of their own
                    onAnimationEnd={(event) => event.target === event.currentTarget && land(layer.serial)}>
                    {children(layer.index)}
                </div>
            ))}
        </div>
    );
};

/** Goes through the items by itself while its screen is showing, until someone picks one. */
export const usePicker = (id: string, count: number, nextAfterMs: number) => {
    const { picked, pick } = usePicking(id);
    const [isShowing, setIsShowing] = useState(false);
    const [isTaken, setIsTaken] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const hoverRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => {
        const screen = rootRef.current?.closest("section");
        if (!screen) return;
        const observer = new IntersectionObserver((entries) => setIsShowing(!!entries.at(-1)?.isIntersecting), {
            threshold: 0.5,
        });
        observer.observe(screen);
        return () => observer.disconnect();
    }, []);

    const showNext = useEffectEvent(() => pick((picked.index + 1) % count));

    useEffect(() => {
        if (!isShowing || isTaken || prefersLessMotion()) return;
        let waitedMs = 0;
        const timer = setInterval(() => {
            // Someone reading or about to click shouldn't have it change under them, or just after they move off
            const isPaused = document.querySelector(`[data-pauses="${id}"]:is(:hover, :focus-within)`);
            waitedMs = isPaused ? 0 : waitedMs + CHECK_MS;
            if (waitedMs >= nextAfterMs) showNext();
        }, CHECK_MS);
        return () => clearInterval(timer);
    }, [id, isShowing, isTaken, nextAfterMs, picked.index]);

    const take = (index: number) => {
        setIsTaken(true);
        pick(index);
    };

    // Only a mouse that moves counts: scrolling can bring a button under one that is resting
    const handleMove = (event: PointerEvent, index: number) => {
        if (event.pointerType !== "mouse" || hoverRef.current || !(event.movementX || event.movementY)) return;
        hoverRef.current = setTimeout(() => take(index), HOVER_MS);
    };

    const handleLeave = () => {
        clearTimeout(hoverRef.current);
        hoverRef.current = undefined;
    };

    const pickerProps = (index: number) => ({
        "aria-pressed": index === picked.index,
        onClick: () => take(index),
        onPointerMove: (event: PointerEvent) => handleMove(event, index),
        onPointerLeave: handleLeave,
    });

    return { rootRef, index: picked.index, pickerProps };
};
