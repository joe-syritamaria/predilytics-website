"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { ArrowUpRight, Download, Pause, Play } from "lucide-react";
import styles from "./Hero.module.css";

interface HeroProps {
  onSeeHow: () => void;
}

/* The clip is one 10-second molding cycle. It opens 2.1 seconds in, with both
   cavities full, so the still picture and the first frame are the same moment. */
const CYCLE = 10;
const CLIP_STARTS_AT = 2.1;

const PHASES = [
  { until: 2, name: "Fill", note: "Melt runs through the hot runner into both cavities." },
  { until: 3.4, name: "Pack and hold", note: "Pressure packs both parts while the gates set." },
  { until: 5.7, name: "Cool", note: "Coolant channels draw heat out of both parts." },
  { until: 8.4, name: "Open and eject", note: "The mold opens and the pins free both parts." },
  { until: CYCLE, name: "Close", note: "The halves close, ready for the next shot." },
];

const phaseAt = (cycle: number) => {
  const found = PHASES.findIndex((phase) => cycle < phase.until);
  return found < 0 ? PHASES.length - 1 : found;
};

export default function Hero({ onSeeHow }: HeroProps) {
  const isDemoMode =
    process.env.NEXT_PUBLIC_DEMO_MODE === "true";
  const tryItOutHref = isDemoMode ? "/demo" : "/login";

  const clipRef = useRef<HTMLVideoElement>(null);
  const lineRef = useRef<HTMLInputElement>(null);
  const shouldPlay = useRef(true); // off once the visitor pauses or drags the line
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState(phaseAt(CLIP_STARTS_AT));

  const show = useCallback((cycle: number) => {
    if (lineRef.current) lineRef.current.value = String(cycle);
    setPhase(phaseAt(cycle));
  }, []);

  useEffect(() => {
    const clip = clipRef.current;
    if (!clip) return;
    clip.muted = true; // browsers only start silent clips on their own

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    let frame = 0;

    const follow = () => {
      show((clip.currentTime + CLIP_STARTS_AT) % CYCLE);
      frame = requestAnimationFrame(follow);
    };
    const settle = () => {
      if (shouldPlay.current && onScreen) clip.play().catch(() => {});
      else clip.pause();
    };
    const handlePlay = () => {
      setPlaying(true);
      cancelAnimationFrame(frame);
      follow();
    };
    const handlePause = () => {
      setPlaying(false);
      cancelAnimationFrame(frame);
    };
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
      cancelAnimationFrame(frame);
      clip.removeEventListener("play", handlePlay);
      clip.removeEventListener("pause", handlePause);
      calm.removeEventListener("change", handleCalm);
    };
  }, [show]);

  const handleToggle = () => {
    const clip = clipRef.current;
    if (!clip) return;
    shouldPlay.current = clip.paused;
    if (clip.paused) clip.play().catch(() => {});
    else clip.pause();
  };

  const handleDrag = (event: ChangeEvent<HTMLInputElement>) => {
    const cycle = event.target.valueAsNumber;
    const clip = clipRef.current;
    shouldPlay.current = false;
    if (clip) {
      clip.pause();
      clip.currentTime = (cycle - CLIP_STARTS_AT + CYCLE) % CYCLE;
    }
    show(cycle);
  };

  return (
    <section className={styles.hero}>
      <div className={styles.top}>
        <div className={styles.wrap}>
          <div className={styles.copy}>
            <span className={styles.label}>Predictive maintenance analytics</span>

            <h1 className={styles.title}>
              Manage mold repairs before they even happen!
            </h1>

            <p className={styles.lead}>
              MoldPredict™ helps manufacturing teams forecast mold risk, schedule
              maintenance, and avoid unplanned downtime with{" "}
              <span className={styles.whole}>data-driven</span> insights.
            </p>

            <div className={styles.actions}>
              <Link href={tryItOutHref} className={`${styles.button} ${styles.primary}`}>
                Try It Out
              </Link>
              <button type="button" onClick={onSeeHow} className={`${styles.button} ${styles.outline}`}>
                See How It Works
              </button>
            </div>

            <div className={styles.links}>
              <Link href="/moldpredict/downloads" className={styles.link}>
                <Download size={18} aria-hidden="true" />
                Download
              </Link>
              <Link href="/moldpredict/registry" target="_blank" rel="noreferrer" className={styles.link}>
                Global Mold Registry
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.media}>
          <video
            ref={clipRef}
            className={styles.clip}
            poster="/images/moldpredict-hero-still.jpg"
            preload="auto"
            muted
            loop
            playsInline
            aria-label="Two-cavity injection mold in the press: plastic fills two round caps, they cool, the mold opens and the caps are ejected"
          >
            <source src="/videos/moldpredict-hero-phone.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/videos/moldpredict-hero.mp4" type="video/mp4" />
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

          {/* all five notes share one cell, so the row keeps its height as they change */}
          <div className={styles.notes}>
            {PHASES.map(({ name, note }, index) => (
              <div key={name} className={index === phase ? undefined : styles.waiting}>
                <p className={styles.phaseName}>{name}</p>
                <p className={styles.phaseNote}>{note}</p>
              </div>
            ))}
          </div>

          <div className={styles.plot}>
            <div className={styles.legend}>
              <span className={styles.pressure}>Cavity pressure</span>
              <span className={styles.heat}>Melt temperature</span>
              <span className={styles.caveat}>Illustrative cycle</span>
            </div>

            <div className={styles.chart}>
              <svg viewBox="0 0 1000 84" preserveAspectRatio="none" aria-hidden="true">
                <path className={styles.grid} vectorEffect="non-scaling-stroke" d="M200 0V84M340 0V84M570 0V84M840 0V84M0 83.5H1000" />
                <path className={styles.heatLine} vectorEffect="non-scaling-stroke" d="M0 61.6C18.3 61.6 36.7 61.6 55 61.6C65 61.6 75 57.8 85 53.2C95 48.6 105 19.4 115 16.8C126.7 13.8 138.3 11.9 150 11.9C170 11.9 190 11.9 210 11.9C226.7 11.9 243.3 15.9 260 18.2C283.3 21.5 306.7 26.2 330 29.4C363.3 34 396.7 38.5 430 41.3C476.7 45.3 523.3 48 570 50.4C613.3 52.6 656.7 54.5 700 56C746.7 57.7 793.3 59.6 840 60.2C893.3 60.9 946.7 61.1 1000 61.6" />
                <path className={styles.pressureLine} vectorEffect="non-scaling-stroke" d="M0 77C11.7 77 23.3 77 35 77C46.7 77 58.3 73.3 70 71.4C86.7 68.7 103.3 66.1 120 63C138.3 59.6 156.7 58.1 175 51.8C180.7 49.9 186.3 46.6 192 40.6C196.7 35.7 201.3 7 206 7C212.3 7 218.7 20.3 225 22.4C233.3 25.1 241.7 26.6 250 27.3C276.7 29.4 303.3 28.6 330 30.8C343.3 31.9 356.7 38 370 42C390 48 410 56.8 430 61.6C450 66.4 470 70.5 490 72.8C506.7 74.7 523.3 77 540 77C693.3 77 846.7 77 1000 77" />
              </svg>
              <input
                ref={lineRef}
                className={styles.line}
                type="range"
                min={0}
                max={CYCLE}
                step="any"
                defaultValue={CLIP_STARTS_AT}
                onChange={handleDrag}
                aria-label="Position in the molding cycle"
                aria-valuetext={PHASES[phase].name}
              />
            </div>

            <div className={styles.ticks} aria-hidden="true">
              {PHASES.map(({ name }) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
