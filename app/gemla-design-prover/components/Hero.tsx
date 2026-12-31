"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { PILOT_LINK } from "../contact";
import styles from "./Hero.module.css";

/* The same mold in the same view for every step, so a step is a change of color. */
const STEPS = [
  {
    name: "Capture",
    note: "Design revisions, constraints and evidence come together.",
    image: "/images/design-prover/mold-capture.jpg",
    alt: "Open injection mold in a CAD view: see-through plates with the hot runner, inserts, guide pins, ejectors and cooling in different colors",
    keys: [],
  },
  {
    name: "Map",
    note: "Features are linked to tooling and engineering obligations.",
    image: "/images/design-prover/mold-map.jpg",
    alt: "The same mold in gray, with the molded housing, its two inserts and the nearby ejector pins in blue",
    keys: [{ color: "linked", label: "Linked to the mounting tab" }],
  },
  {
    name: "Certify",
    note: "Checkable evidence is stored with its assumptions.",
    image: "/images/design-prover/mold-certify.jpg",
    alt: "The same mold with all of its tooling in teal",
    keys: [{ color: "proved", label: "Evidence on file" }],
  },
  {
    name: "Reverify",
    note: "A mounting tab changes. Evidence that still applies is reused.",
    image: "/images/design-prover/mold-reverify.jpg",
    alt: "The same mold in teal, with the changed mounting tab, the two inserts and the nearby ejector pins in amber",
    keys: [
      { color: "proved", label: "Evidence reused" },
      { color: "again", label: "Checked again" },
    ],
  },
] as const;

const LAST = STEPS.length - 1;
const STEP_TIME = 3000;

export default function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const mayStart = useRef(true); // off once the steps have run, or the visitor uses the strip
  const [{ step, before }, setView] = useState({ step: 0, before: 0 });
  const [playing, setPlaying] = useState(false);
  const [pictures, setPictures] = useState(0); // how many have arrived

  const show = (next: number) => setView((view) => ({ step: next, before: view.step }));

  // show the four steps once, when all pictures are there and in view, then rest on the first
  useEffect(() => {
    const media = mediaRef.current;
    if (!media || pictures < STEPS.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      if (mayStart.current) setPlaying(true);
      mayStart.current = false;
    });
    watcher.observe(media);
    return () => watcher.disconnect();
  }, [pictures]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (step === LAST) setPlaying(false);
      show(step === LAST ? 0 : step + 1);
    }, STEP_TIME);
    return () => clearTimeout(timer);
  }, [playing, step]);

  const handleToggle = () => {
    mayStart.current = false;
    if (!playing) show(step === LAST ? 0 : step + 1);
    setPlaying(!playing);
  };

  const handleStep = (index: number) => {
    mayStart.current = false;
    setPlaying(false);
    show(index);
  };

  return (
    <section className={styles.hero} aria-label="GEMLA Design-Prover">
      <div className={styles.top}>
        <div className={styles.wrap}>
          <div className={styles.copy}>
            <span className={styles.label}>Engineering change intelligence</span>

            <h1 className={styles.title}>
              Make the next design change easier to verify
            </h1>

            <p className={styles.lead}>
              GEMLA Design-Prover preserves design evidence, identifies affected
              tooling, and reverifies only what needs to change.
            </p>

            <div className={styles.actions}>
              <a href={PILOT_LINK} className={`${styles.button} ${styles.primary}`}>
                Discuss a pilot
              </a>
              <a href="#example" className={`${styles.button} ${styles.outline}`}>
                See an example
              </a>
            </div>
          </div>
        </div>

        <div ref={mediaRef} className={styles.media}>
          <div className={styles.picture}>
            {STEPS.map(({ name, image, alt }, index) => (
              <Image
                key={name}
                src={image}
                alt={index === step ? alt : ""}
                fill
                sizes="(max-width: 860px) 160vw, 92vw"
                preload={index === 0}
                loading={index === 0 ? undefined : "eager"}
                fetchPriority={index === 0 ? "high" : "low"}
                className={`${styles.shot} ${index === step ? styles.shown : index === before ? styles.under : ""}`}
                onLoad={() => setPictures((count) => count + 1)}
              />
            ))}
          </div>
          <div className={styles.scrim} aria-hidden="true" />
        </div>
      </div>

      <div className={styles.strip}>
        <div className={`${styles.wrap} ${styles.row}`}>
          <button type="button" onClick={handleToggle} className={`${styles.button} ${styles.outline} ${styles.toggle}`}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            {playing ? "Pause" : "Play"}
          </button>

          {/* all notes share one cell, so the row keeps its height as they change */}
          <div className={styles.notes}>
            {STEPS.map(({ name, note }, index) => (
              <div key={name} className={index === step ? undefined : styles.waiting}>
                <p className={styles.stepName}>{name}</p>
                <p className={styles.stepNote}>{note}</p>
              </div>
            ))}
          </div>

          <div className={styles.track}>
            <div className={styles.legend}>
              {STEPS[step].keys.map(({ color, label }) => (
                <span key={label} className={`${styles.key} ${styles[color]}`}>
                  {label}
                </span>
              ))}
              <span className={styles.caveat}>Illustrative design</span>
            </div>

            <ol className={styles.steps}>
              {STEPS.map(({ name }, index) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => handleStep(index)}
                    className={`${styles.step} ${index < step ? styles.done : ""} ${playing && index === step ? styles.running : ""}`}
                    aria-current={index === step ? "step" : undefined}
                  >
                    <span className={styles.number}>{index + 1}</span>
                    {name}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
