"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";
import styles from "../DesignProver.module.css";

/* An illustrative year of one tooling program. Visitors can change every number. */
const FIELDS = [
  { key: "changes", label: "Change requests per year", start: 150, max: 99_999 },
  { key: "hours", label: "Review hours per request", start: 16, max: 9_999 },
  { key: "rate", label: "Labor cost per hour ($)", start: 100, max: 9_999 },
  { key: "covered", label: "Changes covered (%)", start: 60, max: 100 },
  { key: "saved", label: "Less labor on those (%)", start: 80, max: 100 },
] as const;

type Numbers = Record<(typeof FIELDS)[number]["key"], number>;

const START = Object.fromEntries(FIELDS.map(({ key, start }) => [key, start])) as Numbers;

const format = (amount: number) => Math.round(amount).toLocaleString("en-US");

function NumberField({
  label,
  value,
  max,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  onChange: (value: number) => void;
}) {
  // plain digits while someone is typing, 1,200 once they leave the box
  const [draft, setDraft] = useState<string | null>(null);

  const handleChange = ({ target: box }: ChangeEvent<HTMLInputElement>) => {
    const digitsIn = (text: string) => text.replace(/\D/g, "");
    const digits = digitsIn(box.value).slice(0, String(max).length);
    const cursor = digitsIn(box.value.slice(0, box.selectionStart ?? undefined)).length;
    const capped = Math.min(max, Number(digits));
    setDraft(Number(digits) > max ? String(max) : digits);
    onChange(capped);
    // dropping the commas moves the cursor to the end, so put it back where it was
    requestAnimationFrame(() => {
      if (document.activeElement === box) box.setSelectionRange(cursor, cursor);
    });
  };

  return (
    <label className={styles.field}>
      {label}
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={draft ?? format(value)}
        onChange={handleChange}
        onBlur={() => setDraft(null)}
      />
    </label>
  );
}

export default function Savings() {
  const [numbers, setNumbers] = useState(START);

  const hours = numbers.changes * numbers.hours;
  const cost = hours * numbers.rate;
  const share = (numbers.covered * numbers.saved) / 10_000; // of all review labor

  return (
    <section className={styles.band} aria-labelledby="savings-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="savings-title" className={styles.title}>
            What could one engineering program save?
          </h2>
          <p className={styles.lead}>
            The hidden cost is repeated engineering time. Put in your own numbers
            to see it for your program.
          </p>
        </div>

        <div className={`${styles.split} ${styles.sum}`}>
          <div className={styles.fields}>
            {FIELDS.map(({ key, label, max }) => (
              <NumberField
                key={key}
                label={label}
                value={numbers[key]}
                max={max}
                onChange={(value) => setNumbers((before) => ({ ...before, [key]: value }))}
              />
            ))}
          </div>

          <div className={styles.outcome} role="status">
            <div className={styles.cost}>
              <p>
                Current workflow <strong>${format(cost)}</strong>
              </p>
              <span style={{ width: cost ? "100%" : 0 }} />
            </div>
            <div className={`${styles.cost} ${styles.with}`}>
              <p>
                With Design-Prover <strong>${format(cost * (1 - share))}</strong>
              </p>
              <span style={{ width: cost ? `${(1 - share) * 100}%` : 0 }} />
            </div>
            <div>
              <p className={styles.amount}>${format(cost * share)}</p>
              <p>
                Potential gross savings per year: {format(hours * share)}&nbsp;hours,
                or {Math.round(share * 100)}% less labor.
              </p>
            </div>
          </div>
        </div>

        <p className={styles.caveat}>
          Scenario assumptions, not surveyed industry averages, a price quote or a
          guarantee. Gross savings are before deployment and license costs. Rework
          and delay costs are excluded.
        </p>
      </div>
    </section>
  );
}
