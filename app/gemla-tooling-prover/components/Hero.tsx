"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FileBox, FileCheck2, Pause, Play, Waves } from "lucide-react";
import { ONLINE_PAGE } from "../plans";
import styles from "./Hero.module.css";

/* What goes in, what happens, what comes out. */
const FACTS = [
  { Icon: FileBox, name: "One STEP file in", note: "The 3D part that came with the RFQ." },
  { Icon: Waves, name: "Feasibility and mold flow", note: "Draft, walls, slides, gates, fill, warp." },
  { Icon: FileCheck2, name: "DFM report out", note: "Page and slides, ready for your customer." },
];

export default function Hero() {
  const clipRef = useRef<HTMLVideoElement>(null);
  const shouldPlay = useRef(true); // off once the visitor pauses
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const clip = clipRef.current;
    if (!clip) return;
    clip.muted = true; // browsers only start silent clips on their own

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;

    const settle = () => {
      if (shouldPlay.current && onScreen) clip.play().catch(() => {});
      else clip.pause();
    };
    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleCalm = () => {
      shouldPlay.current = !calm.matches;
      settle();
    };

    shouldPlay.current = !calm.matches;
    clip.addEventListener("play", handlePlay);
    clip.addEventListener("pause", handlePause);
    calm.addEventListener("change", handleCalm);

    // rest the clip while it is scrolled out of view
    const watcher = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      settle();
    });
    watcher.observe(clip);

    return () => {
      watcher.disconnect();
      clip.removeEventListener("play", handlePlay);
      clip.removeEventListener("pause", handlePause);
      calm.removeEventListener("change", handleCalm);
    };
  }, []);

  const handleToggle = () => {
    const clip = clipRef.current;
    if (!clip) return;
    shouldPlay.current = clip.paused;
    if (clip.paused) clip.play().catch(() => {});
    else clip.pause();
  };

  return (
    <section className={styles.hero} aria-label="GEMLA Tooling Prover">
      <div className={styles.top}>
        <div className={styles.wrap}>
          <div className={styles.copy}>
            <span className={styles.label}>Feasibility, mold flow and DFM for RFQs</span>

            <h1 className={styles.title}>Clear the part before you quote the tool</h1>

            <p className={styles.lead}>
              Marketing uploads the customer&rsquo;s 3D part. GEMLA Tooling Prover
              reviews feasibility, runs mold flow and writes the DFM report. Your
              customer sees what to change, and tooling steps in at the quote.
            </p>

            <div className={styles.actions}>
              <Link href={ONLINE_PAGE} className={`${styles.button} ${styles.primary}`}>
                Check a part
              </Link>
              <a href="#report" className={`${styles.button} ${styles.outline}`}>
                See a sample report
              </a>
            </div>
          </div>
        </div>

        <div className={styles.media}>
          <video
            ref={clipRef}
            className={styles.clip}
            poster="/images/tooling-prover/hero-still.jpg"
            preload="auto"
            muted
            loop
            playsInline
            aria-label="Molded plastic parts on a dark table: housings, covers, grips, knobs, clips and trays. One after another they lift off and settle back"
          >
            <source src="/videos/tooling-prover-hero-phone.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/videos/tooling-prover-hero.mp4" type="video/mp4" />
          </video>
          <div className={styles.scrim} aria-hidden="true" />
        </div>
      </div>

      <div className={styles.strip}>
        <div className={`${styles.wrap} ${styles.row}`}>
          <button type="button" onClick={handleToggle} className={`${styles.button} ${styles.outline} ${styles.toggle}`}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            {playing ? "Pause" : "Play"}
          </button>

          <ul className={styles.facts}>
            {FACTS.map(({ Icon, name, note }) => (
              <li key={name}>
                <Icon size={26} aria-hidden="true" />
                <div>
                  <p className={styles.factName}>{name}</p>
                  <p>{note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
