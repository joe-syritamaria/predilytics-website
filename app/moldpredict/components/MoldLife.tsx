"use client";

import Link from "next/link";
import { useState } from "react";
import type { ChangeEvent } from "react";
import styles from "./MoldLife.module.css";

/* Guideline cycle counts from the SPI classification of injection molds up to 400 tons. */
const CLASSES = [
  { id: "101", note: "1 million or more", guideline: 1_000_000, openEnded: true },
  { id: "102", note: "Up to 1 million", guideline: 1_000_000, openEnded: false },
  { id: "103", note: "Under 500,000", guideline: 500_000, openEnded: false },
  { id: "104", note: "Under 100,000", guideline: 100_000, openEnded: false },
  { id: "105", note: "Up to 500", guideline: 500, openEnded: false },
];

type MoldClass = (typeof CLASSES)[number];

/* The chart runs from zero to 125% of the chosen class, so its guideline always
   lands on the fourth of five divisions. The line moves in thousandths of it. */
const LANE = 60;
const LINE_END = 1250;

const format = (count: number) => Math.round(count).toLocaleString("en-US");
const short = (count: number) =>
  count >= 1_000_000 ? `${count / 1_000_000}M` : count >= 1_000 ? `${count / 1_000}K` : String(count);
const across = (count: number, { guideline }: MoldClass) =>
  Math.min(100, (count / (guideline * 1.25)) * 100);

function reading({ id, guideline, openEnded }: MoldClass, cycles: number, perDay: number) {
  const left = guideline - cycles;
  const share = Math.max(cycles > 0 ? 1 : 0, Math.min(99, Math.round((cycles / guideline) * 100)));
  const days = perDay > 0 && left > 0 ? Math.ceil(left / perDay) : 0;
  const toGo = `${format(left)} ${left === 1 ? "cycle" : "cycles"} to go.`;
  const pace = days
    ? ` At ${format(perDay)} cycles a day, that is about ${format(days)} production ${days === 1 ? "day" : "days"}.`
    : "";

  if (openEnded && left > 0)
    return {
      title: `${share}% of the way to one million`,
      note: `${toGo}${pace} Class 101 molds are built for one million or more.`,
    };
  if (openEnded)
    return {
      title: "Past one million cycles",
      note: "Class 101 is open-ended: molds in this class are built for one million cycles or more.",
    };
  if (left > 0) return { title: `${share}% of the Class ${id} guideline`, note: `${toGo}${pace}` };
  if (left === 0)
    return {
      title: `At the Class ${id} guideline`,
      note: "A full prediction shows what this mold needs next.",
    };
  return {
    title: `Past the Class ${id} guideline`,
    note: `${format(-left)} cycles beyond ${format(guideline)}. A full prediction shows what this mold needs next.`,
  };
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  // plain digits while someone is typing, 310,000 once they leave the box
  const [draft, setDraft] = useState<string | null>(null);

  const handleChange = ({ target: box }: ChangeEvent<HTMLInputElement>) => {
    const digitsIn = (text: string) => text.replace(/\D/g, "");
    const digits = digitsIn(box.value).slice(0, 8);
    const cursor = digitsIn(box.value.slice(0, box.selectionStart ?? undefined)).length;
    setDraft(digits);
    onChange(Number(digits));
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

export default function MoldLife() {
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  const [classId, setClassId] = useState("103");
  const [cycles, setCycles] = useState(310_000);
  const [perDay, setPerDay] = useState(1_900);

  const row = CLASSES.findIndex(({ id }) => id === classId);
  const chosen = CLASSES[row];
  const position = across(cycles, chosen);
  const result = reading(chosen, cycles, perDay);

  const runsPast = (item: MoldClass) =>
    item.openEnded || item.guideline > chosen.guideline * 1.25;
  const laneTop = (index: number) => index * LANE + 17;

  return (
    <div className={styles.moldLife}>
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="mold-life-title" className={styles.title}>
            Where is your mold in its life?
          </h2>
          <p className={styles.lead}>
            Choose your mold’s SPI class, then drag the line to its cycle count.
          </p>
        </div>

        <div className={styles.columns}>
          <div className={styles.left}>
            <div className={styles.board}>
              <div role="group" aria-label="SPI mold class">
                {CLASSES.map(({ id, note }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setClassId(id)}
                    className={styles.lane}
                    aria-pressed={id === classId}
                  >
                    <strong>Class {id}</strong>
                    <span>{note}</span>
                  </button>
                ))}
              </div>

              <div className={styles.chart}>
                <svg className={styles.grid} viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
                  <path vectorEffect="non-scaling-stroke" d="M0 0V300M200 0V300M400 0V300M600 0V300M800 0V300" />
                </svg>
                {CLASSES.map((item, index) => (
                  <div
                    key={item.id}
                    className={`${styles.bar} ${index === row ? styles.chosen : ""} ${runsPast(item) ? styles.runsPast : ""}`}
                    style={{
                      top: laneTop(index),
                      width: runsPast(item) ? "100%" : `${across(item.guideline, chosen)}%`,
                    }}
                  />
                ))}
                <div
                  className={styles.used}
                  style={{
                    top: laneTop(row),
                    width: `${Math.min(position, chosen.openEnded ? 100 : 80)}%`,
                  }}
                />
                <input
                  className={styles.line}
                  type="range"
                  min={0}
                  max={LINE_END}
                  step={chosen.guideline > 1_000 ? 1 : 2}
                  value={Math.min(LINE_END, Math.round((cycles / chosen.guideline) * 1_000))}
                  onChange={(event) =>
                    setCycles(Math.round((event.target.valueAsNumber / 1_000) * chosen.guideline))
                  }
                  aria-label="Cycles so far"
                  aria-valuetext={`${format(cycles)} cycles`}
                />
                <span
                  className={styles.flag}
                  style={{ left: `clamp(70px, ${position}%, calc(100% - 70px))` }}
                  aria-hidden="true"
                >
                  {format(cycles)} cycles
                </span>
              </div>

              <div className={styles.scale} aria-hidden="true">
                <svg viewBox="0 0 1000 16" preserveAspectRatio="none">
                  <path
                    vectorEffect="non-scaling-stroke"
                    d={Array.from({ length: 51 }, (_, tick) => `M${tick * 20} 0V${tick % 10 === 0 ? 16 : tick % 5 === 0 ? 11 : 7}`).join("")}
                  />
                </svg>
                <span>0</span>
                {[1, 2, 3, 4].map((quarter) => (
                  <span key={quarter} style={{ left: `${quarter * 20}%` }}>
                    {short((chosen.guideline * quarter) / 4)}
                  </span>
                ))}
              </div>
            </div>

            <p className={styles.source}>
              Guideline cycle counts from the SPI mold classifications, for molds up to 400 tons.
              Resin abrasion, maintenance and technique shape real mold life too, so MoldPredict
              works from your own production data and cycle behavior.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.fields}>
              <NumberField label="Cycles so far" value={cycles} onChange={setCycles} />
              <NumberField label="Cycles per day" value={perDay} onChange={setPerDay} />
            </div>
            <div className={styles.result} role="status">
              <p className={styles.resultTitle}>{result.title}</p>
              <p className={styles.resultNote}>{result.note}</p>
            </div>
            <Link href={isDemoMode ? "/demo" : "/login"} prefetch={false} className={styles.button}>
              Get the full prediction
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
