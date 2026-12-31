"use client";

import { useState } from "react";
import { Check, ScanSearch } from "lucide-react";
import styles from "../DesignProver.module.css";

/* Hypothetical ranges of one flange height, in millimeters. */
const TOOLS = [
  { name: "Injection tooling", from: 20, to: 30 },
  { name: "Trim tool", from: 21, to: 29 },
  { name: "Assembly fixture", from: 22, to: 31 },
  { name: "Inspection gauge", from: 21, to: 28 },
];
const SHARED = {
  from: Math.max(...TOOLS.map(({ from }) => from)),
  to: Math.min(...TOOLS.map(({ to }) => to)),
};
const AXIS = { from: 18, to: 32 };
const MARKS = [18, 20, 22, 24, 26, 28, 30, 32];

const across = (height: number) => ((height - AXIS.from) / (AXIS.to - AXIS.from)) * 100;
const holds = ({ from, to }: { from: number; to: number }, height: number) =>
  height >= from && height <= to;
const list = (names: string[]) =>
  names.length < 2
    ? names.join("")
    : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

export default function DesignEnvelope() {
  const [height, setHeight] = useState(25);

  const covered = holds(SHARED, height);
  const beyond = TOOLS.filter((tool) => !holds(tool, height)).map(
    ({ name }) => `the ${name.toLowerCase()}`
  );

  return (
    <section className={styles.band} aria-labelledby="envelope-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="envelope-title" className={styles.title}>
            Certify a family of feasible designs
          </h2>
          <p className={styles.lead}>
            Know which modifications are covered by existing tooling before the
            next revision is released. Drag the line to a flange height.
          </p>
        </div>

        <div className={styles.split}>
          <div className={styles.board}>
            <div className={styles.lanes} aria-hidden="true">
              {TOOLS.map(({ name }) => (
                <span key={name}>{name}</span>
              ))}
              <strong>Combined envelope</strong>
            </div>

            <div className={styles.chart}>
              {MARKS.map((mark) => (
                <i key={mark} className={styles.mark} style={{ left: `${across(mark)}%` }} />
              ))}
              {[...TOOLS, { name: "Combined envelope", ...SHARED }].map((tool, index) => (
                <div
                  key={tool.name}
                  className={`${styles.range} ${index === TOOLS.length ? styles.shared : ""} ${holds(tool, height) ? "" : styles.beyond}`}
                  style={{
                    top: index * 56 + 12,
                    left: `${across(tool.from)}%`,
                    width: `${across(tool.to) - across(tool.from)}%`,
                  }}
                >
                  <span>{tool.from}</span>
                  <span>{tool.to}</span>
                </div>
              ))}
              <input
                className={styles.line}
                type="range"
                min={AXIS.from}
                max={AXIS.to}
                step={0.5}
                value={height}
                onChange={(event) => setHeight(event.target.valueAsNumber)}
                aria-label="Flange height in millimeters"
                aria-valuetext={`${height.toFixed(1)} mm, ${covered ? "covered by existing tooling" : "more evidence needed"}`}
              />
              <span
                className={styles.flag}
                style={{ left: `clamp(38px, ${across(height)}%, calc(100% - 38px))` }}
                aria-hidden="true"
              >
                {height.toFixed(1)} mm
              </span>
            </div>

            <div className={styles.scale} aria-hidden="true">
              {MARKS.map((mark) => (
                <span key={mark} style={{ left: `${across(mark)}%` }}>
                  {mark}
                </span>
              ))}
              <span className={styles.unit}>Flange height (mm)</span>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.result}>
              <p className={styles.resultTitle}>
                {covered ? "Covered by existing tooling" : "More evidence needed"}
              </p>
              <p>
                {covered
                  ? `A flange of ${height.toFixed(1)} mm lies inside all four ranges. The shared window runs from ${SHARED.from} to ${SHARED.to} mm.`
                  : `A flange of ${height.toFixed(1)} mm is outside the range of ${list(beyond)}. It needs further verification there, and can still be feasible.`}
              </p>
            </div>
            <ul className={styles.checks}>
              {TOOLS.map((tool) => {
                const inside = holds(tool, height);
                return (
                  <li key={tool.name}>
                    {inside ? (
                      <Check size={20} aria-hidden="true" className={styles.proved} />
                    ) : (
                      <ScanSearch size={20} aria-hidden="true" className={styles.again} />
                    )}
                    <span>{tool.name}</span>
                    <span>{inside ? "Reuse" : "Verify"}</span>
                  </li>
                );
              })}
            </ul>
            <p className={styles.caveat}>Hypothetical ranges.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
