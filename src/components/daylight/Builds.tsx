"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import type { SmallProject } from "@/content/home-content";
import { external } from "./external";
import { usePicker, usePicking } from "./picking";
import { ExternalIcon } from "./words";
import styles from "./daylight.module.css";

const NEXT_AFTER_MS = 4000;

const brand = ({ background, ink }: SmallProject) => ({ background, color: ink }) as CSSProperties;

// One size everywhere, so the card reuses the pictures the buttons have already loaded
const Logo = ({ project }: { project: SmallProject }) => <Image src={project.logo} alt="" sizes="256px" />;

/** A card in the product's own colours. Picking another project turns it over. */
export const BuildsCard = ({ projects }: { projects: SmallProject[] }) => {
    const { picked } = usePicking("builds");
    return (
        <div className={styles.build} aria-hidden>
            <div className={styles.buildTurn} style={{ transform: `rotateY(${picked.turns * 180}deg)` }}>
                {picked.sides.map((index, side) => {
                    const project = projects[index];
                    return (
                        <div key={side} className={styles.buildSide} style={brand(project)}>
                            <Logo project={project} />
                            <b>{project.name}</b>
                            <span>{project.runsOn}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

/** The logos to pick from, and the picked project in large type. Goes through them by itself until someone picks one. */
export const BuildsWords = ({ title, projects }: { title: string; projects: SmallProject[] }) => {
    const { rootRef, index: pickedIndex, pickerProps } = usePicker("builds", projects.length, NEXT_AFTER_MS);

    return (
        <div ref={rootRef} className={styles.builds} data-pauses="builds">
            <h2>{title}</h2>
            <ul>
                {projects.map((project, index) => (
                    <li key={project.name}>
                        <button
                            type="button"
                            aria-label={project.name}
                            style={brand(project)}
                            {...pickerProps(index)}>
                            <Logo project={project} />
                        </button>
                    </li>
                ))}
            </ul>
            <div className={styles.captions}>
                {projects.map(({ name, line, href }, index) => (
                    <a key={name} href={href} data-picked={index === pickedIndex ? "" : undefined} {...external(href)}>
                        <h3>
                            {name}
                            <ExternalIcon />
                        </h3>
                        <p>{line}</p>
                    </a>
                ))}
            </div>
        </div>
    );
};
