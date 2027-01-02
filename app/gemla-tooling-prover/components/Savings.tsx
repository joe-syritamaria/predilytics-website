"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";
import { MONTH_PRICE, REPORT_PRICE } from "../plans";
import styles from "../ToolingProver.module.css";

/* An illustrative month of one RFQ desk. Visitors can change every number. */
const FIELDS = [
  { key: "rfqs", label: "RFQs per month", start: 4, max: 9_999 },
  { key: "parts", label: "Molded parts per RFQ", start: 5, max: 999 },
  { key: "looks", label: "Revisions checked per part", start: 2, max: 99 },
  { key: "hours", label: "Engineer hours per check", start: 2, max: 999 },
  { key: "rate", label: "Engineer cost per hour ($)", start: 100, max: 9_999 },
  { key: "stays", label: "Engineer time that stays (%)", start: 20, max: 100 },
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

  const checks = numbers.rfqs * numbers.parts * numbers.looks;
  const hours = checks * numbers.hours;
  const today = hours * numbers.rate;
  const single = checks * REPORT_PRICE;
  const reports = Math.min(single, MONTH_PRICE);
  const withProver = (today * numbers.stays) / 100 + reports;
  const longest = Math.max(today, withProver, 1);
  const gain = today - withProver;

  return (
    <section className={styles.band} aria-labelledby="savings-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="savings-title" className={styles.title}>
            What does a month of feasibility checks cost you?
          </h2>
          <p className={styles.lead}>
            Every revision of every part lands on an engineer&rsquo;s desk before a quote
            goes out. Change the numbers to match your RFQ desk.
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
                Today, {format(checks)} checks by hand <strong>${format(today)}</strong>
              </p>
              <span style={{ width: `${(today / longest) * 100}%` }} />
            </div>
            <div className={`${styles.cost} ${styles.with}`}>
              <p>
                With Tooling Prover, reports included <strong>${format(withProver)}</strong>
              </p>
              <span style={{ width: `${(withProver / longest) * 100}%` }} />
            </div>
            <div className={styles.gains}>
              <div>
                <p className={styles.amount}>
                  {format(hours * (1 - numbers.stays / 100))}&nbsp;hours
                </p>
                <p>of engineering time a month, free for quotes and tool design</p>
              </div>
              <div>
                <p className={styles.amount}>${format(Math.max(gain, 0))}</p>
                <p>
                  {gain > 0
                    ? "saved a month, after the price of the reports"
                    : "With these numbers, checks by hand cost less"}
                </p>
              </div>
            </div>
            <p className={styles.hint}>
              {single <= MONTH_PRICE
                ? `Best plan for ${format(checks)} reports: Pay per report, $${format(single)}.`
                : `Best plan for ${format(checks)} reports: 30-day access, $${MONTH_PRICE}. One by one they would cost $${format(single)}.`}
            </p>
          </div>
        </div>

        <p className={styles.caveat}>
          For illustrative purposes only, with one report for each revision. Actual savings
          vary case by case.
        </p>
      </div>
    </section>
  );
}
