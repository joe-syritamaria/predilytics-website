"use client";

import { useState } from "react";
import { Repeat2 } from "lucide-react";
import styles from "../ToolingProver.module.css";

const LANES = ["Customer", "Marketing", "Tooling engineer"] as const;

type Step = {
  lane: 0 | 1 | 2;
  name: string;
  note: string;
  loops?: true; // comes back with every change round
  product?: true; // done by Tooling Prover
};

/* One customer part on its way from the RFQ to the tooling quote. */
const WAYS: Record<"today" | "prover", Step[]> = {
  today: [
    { lane: 0, name: "Sends the RFQ", note: "3D parts and drawings" },
    { lane: 1, name: "Passes the part on", note: "With the customer’s notes" },
    { lane: 2, name: "Reviews feasibility", note: "Draft, walls, undercuts, flow", loops: true },
    { lane: 1, name: "Passes the changes on", note: "In an email or a call", loops: true },
    { lane: 0, name: "Revises the part", note: "And sends it back", loops: true },
    { lane: 2, name: "Quotes the tool", note: "And the piece part" },
  ],
  prover: [
    { lane: 0, name: "Sends the RFQ", note: "3D parts and drawings" },
    { lane: 1, name: "Uploads the part", note: "Feasibility, mold flow and DFM report in minutes", loops: true, product: true },
    { lane: 1, name: "Sends the report", note: "Every change with its place and value", loops: true },
    { lane: 0, name: "Revises the part", note: "And sends it back", loops: true },
    { lane: 2, name: "Quotes the tool", note: "And the piece part" },
  ],
};

const SLIDERS = [
  { key: "rounds", label: "Change rounds until the part is ready", max: 6 },
  { key: "review", label: "Working days for one tooling review", max: 5 },
  { key: "revise", label: "Working days for the customer to revise", max: 5 },
] as const;

const days = (count: number) => `${count} ${count === 1 ? "day" : "days"}`;

export default function RfqLoop() {
  const [way, setWay] = useState<keyof typeof WAYS>("today");
  const [numbers, setNumbers] = useState({ rounds: 3, review: 2, revise: 2 });
  const { rounds, review, revise } = numbers;

  const steps = WAYS[way];
  const first = steps.findIndex(({ loops }) => loops);
  const last = steps.length - 1 - [...steps].reverse().findIndex(({ loops }) => loops);

  // the last review finds nothing more to change, so there is one more review than change rounds
  const waiting = { today: (rounds + 1) * review + rounds * revise, prover: rounds * revise };
  const longest = Math.max(waiting.today, 1);

  return (
    <section className={styles.band} aria-labelledby="loop-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="loop-title" className={styles.title}>
            The feasibility loop runs for days before tooling can quote
          </h2>
          <p className={styles.lead}>
            Draft, wall thickness, undercuts: every question travels from the
            customer to marketing to tooling and back. Switch between the two ways
            to see where the time goes.
          </p>
        </div>

        <div className={styles.switch} role="group" aria-label="Way of working">
          <button type="button" aria-pressed={way === "today"} onClick={() => setWay("today")}>
            Today
          </button>
          <button type="button" aria-pressed={way === "prover"} onClick={() => setWay("prover")}>
            With Tooling Prover
          </button>
        </div>

        <div className={styles.lanesBox}>
          {LANES.map((lane, index) => (
            <p key={lane} className={styles.lane} style={{ gridRow: index + 1 }}>
              {lane}
            </p>
          ))}
          <ol key={way} className={styles.flow} style={{ "--steps": steps.length } as React.CSSProperties}>
            {steps.map(({ lane, name, note, loops, product }, index) => {
              const next = steps[index + 1];
              return (
                <li
                  key={name}
                  className={`${styles.node} ${product ? styles.product : ""} ${loops ? styles.loops : ""}`}
                  style={{ gridColumn: index + 1, gridRow: lane + 1, "--wait": `${index * 0.09}s` } as React.CSSProperties}
                >
                  <span className={styles.who}>{LANES[lane]}</span>
                  <strong>{name}</strong>
                  <span>{note}</span>
                  {next && (
                    <i
                      aria-hidden="true"
                      className={`${styles.link} ${next.lane > lane ? styles.down : next.lane < lane ? styles.up : ""}`}
                      style={{ "--rows": Math.abs(next.lane - lane) } as React.CSSProperties}
                    />
                  )}
                </li>
              );
            })}
          </ol>
          <p className={styles.repeat} style={{ "--from": first, "--to": last + 1, "--steps": steps.length } as React.CSSProperties}>
            <Repeat2 size={18} aria-hidden="true" />
            {rounds ? `Repeats for ${rounds === 1 ? "one change round" : `${rounds} change rounds`}` : "Clear at the first look"}
          </p>
        </div>

        <div className={`${styles.split} ${styles.sum}`}>
          <div className={styles.sliders}>
            {SLIDERS.map(({ key, label, max }) => (
              <label key={key} className={styles.slider}>
                <span>
                  {label} <output>{numbers[key]}</output>
                </span>
                <input
                  type="range"
                  min={key === "rounds" ? 0 : 1}
                  max={max}
                  value={numbers[key]}
                  onChange={({ target }) => setNumbers((before) => ({ ...before, [key]: target.valueAsNumber }))}
                />
              </label>
            ))}
          </div>

          <div className={styles.outcome} role="status">
            <div className={styles.cost}>
              <p>
                Today, until the quote can start <strong>{days(waiting.today)}</strong>
              </p>
              <span style={{ width: `${(waiting.today / longest) * 100}%` }} />
            </div>
            <div className={`${styles.cost} ${styles.with}`}>
              <p>
                With Tooling Prover{" "}
                <strong>{waiting.prover ? days(waiting.prover) : "Same day"}</strong>
              </p>
              <span style={{ width: `${(waiting.prover / longest) * 100}%` }} />
            </div>
            <p>
              Feasibility reviews on the tooling engineer&rsquo;s desk:{" "}
              <strong className={styles.figure}>{rounds + 1} today</strong>,{" "}
              <strong className={styles.figure}>none</strong> with Tooling Prover. The time
              that stays is the customer&rsquo;s own time to revise.
            </p>
          </div>
        </div>

        <p className={styles.caveat}>Estimate from your numbers, in working days for one part.</p>
      </div>
    </section>
  );
}
