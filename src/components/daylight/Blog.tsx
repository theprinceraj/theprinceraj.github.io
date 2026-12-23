"use client";

import { useState } from "react";
import type { BlogItem } from "@/content/site-content";
import { external } from "./external";
import { postDrawings } from "./postDrawings";
import { StillPage } from "./StillPage";
import { Suit } from "./Suit";
import { ExternalIcon } from "./words";
import styles from "./blog.module.css";

const EVERYTHING = "Everything";

/** The posts beside a list of topics that narrows them down, on the same wall as the homepage. */
export const Blog = ({ posts }: { posts: BlogItem[] }) => {
    const [chosen, setChosen] = useState<string>(EVERYTHING);
    const isShown = (post: BlogItem, topic: string) => topic === EVERYTHING || post.topic === topic;
    const topics = [EVERYTHING, ...new Set(posts.map((post) => post.topic))];

    return (
        <StillPage site="recruiter">
            <main className={styles.columns}>
                <div className={styles.topics}>
                    <h1>Blog</h1>
                    <div role="group" aria-label="Topics">
                        {topics.map((topic) => {
                            const count = posts.filter((post) => isShown(post, topic)).length;
                            return (
                                <button key={topic} type="button" aria-pressed={topic === chosen} onClick={() => setChosen(topic)}>
                                    {topic}
                                    <sup aria-hidden>{count}</sup>
                                    <span className="sr-only">
                                        , {count} {count === 1 ? "post" : "posts"}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
                <ul className={styles.posts}>
                    {posts.map((post) => {
                        const Drawing = post.drawing && postDrawings[post.drawing];
                        return (
                            <li key={post.link} inert={!isShown(post, chosen)}>
                                <div>
                                    <a href={post.link} {...external(post.link)}>
                                        <span className={styles.paper}>{Drawing ? <Drawing /> : <Suit site="recruiter" />}</span>
                                        <span>
                                            <h2>
                                                {post.shortTitle}
                                                <ExternalIcon />
                                            </h2>
                                            <p>{post.summary}</p>
                                        </span>
                                    </a>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </main>
        </StillPage>
    );
};
