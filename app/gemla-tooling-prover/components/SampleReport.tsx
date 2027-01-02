"use client";

import Image from "next/image";
import { useState } from "react";
import { DESIGNS, MEASURES } from "../sample";
import styles from "../ToolingProver.module.css";

/* The pictures of the report. The pale-to-dark scale of the filling ends at the fill time of each design. */
const VIEWS = {
  fill: { tab: "Filling", from: "0 s", scale: styles.fillScale },
  shape: { tab: "Shape after ejection", from: "0.2 mm inwards", scale: styles.shapeScale },
} as const;

const FILL_TIMES = { drawn: "1.2 s", a: "1.22 s", b: "1.68 s", c: "1.2 s" };

const PARTIES = [
  { key: "customer", name: "Customer", none: "No change to the drawing" },
  { key: "Mold maker", name: "Mold maker", none: "No change to the mold" },
  { key: "Molder", name: "Molder", none: "No change to the settings" },
] as const;

const show = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 2 });

export default function SampleReport() {
  const [chosen, setChosen] = useState<(typeof DESIGNS)[number]["id"]>("drawn");
  const [view, setView] = useState<keyof typeof VIEWS>("fill");

  const design = DESIGNS.find(({ id }) => id === chosen) ?? DESIGNS[0];
  const [drawn] = DESIGNS;
  const { met, change, open } = design;
  const all = met + change + open;

  return (
    <section id="report" className={styles.band} aria-labelledby="report-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="report-title" className={styles.title}>
            One part in, up to three moldable options out
          </h2>
          <p className={styles.lead}>
            From a sample report: a housing in HDPE, checked as drawn and with three
            options. Choose one to see the fill, the numbers and who has to act.
          </p>
        </div>

        <div className={styles.switch} role="group" aria-label="Design">
          {DESIGNS.map(({ id, tab }) => (
            <button key={id} type="button" aria-pressed={id === chosen} onClick={() => setChosen(id)}>
              {tab}
            </button>
          ))}
        </div>

        <div className={`${styles.split} ${styles.report}`}>
          <figure className={styles.sheet}>
            <div className={styles.sheetHead}>
              {(Object.keys(VIEWS) as (keyof typeof VIEWS)[]).map((key) => (
                <button key={key} type="button" aria-pressed={key === view} onClick={() => setView(key)}>
                  {VIEWS[key].tab}
                </button>
              ))}
            </div>

            {/* all pictures share one place, so a choice is a change of picture and never a jump */}
            <div className={styles.shots}>
              {DESIGNS.map(({ id, name }) =>
                (Object.keys(VIEWS) as (keyof typeof VIEWS)[]).map((key) => {
                  const shown = id === chosen && key === view;
                  return (
                    <Image
                      key={id + key}
                      src={`/images/tooling-prover/report-${id}-${key}.svg`}
                      alt={shown ? `${VIEWS[key].tab} of the housing, seen from two sides: ${name}` : ""}
                      width={645}
                      height={228}
                      unoptimized
                      className={shown ? undefined : styles.waiting}
                    />
                  );
                }),
              )}
            </div>

            <figcaption>
              <span className={styles.scaleBar}>
                {VIEWS[view].from}
                <i className={VIEWS[view].scale} />
                {view === "fill" ? FILL_TIMES[design.id] : "0.2 mm outwards"}
              </span>
              {view === "fill" && (
                <span className={styles.signs}>
                  <span className={styles.gateSign}>Gate</span>
                  <span className={styles.airSign}>Trapped air</span>
                  <span className={styles.ventSign}>Vented end of fill</span>
                  <span className={styles.weldSign}>Weld line</span>
                </span>
              )}
            </figcaption>
          </figure>

          <div className={styles.facts} role="status">
            <div>
              <h3 className={styles.heading}>{design.name}</h3>
              <p>{design.verdict}</p>
            </div>

            <div className={styles.score}>
              <div aria-hidden="true">
                <i className={styles.metBar} style={{ flexGrow: met }} />
                <i className={styles.changeBar} style={{ flexGrow: change }} />
                <i className={styles.openBar} style={{ flexGrow: open }} />
              </div>
              <p>
                <strong className={styles.proved}>{met}</strong> of {all} requirements met,{" "}
                <strong className={change ? styles.stop : styles.proved}>{change}</strong> to change,{" "}
                <strong className={styles.again}>{open}</strong> waiting for a value
              </p>
            </div>

            <dl className={styles.measures}>
              {MEASURES.map(({ name, unit }, index) => {
                const value = design.values[index];
                const before = drawn.values[index];
                return (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>
                      <strong>
                        {show(value)} {unit}
                      </strong>
                      {value !== before && <span>was {show(before)}</span>}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        {design.id === "drawn" ? (
          <p className={styles.note}>
            The report lists all 33 points with place, value and limit: 19 places that trap
            air, 12 corners and bosses without an ejector nearby, and the stress of the melt at
            the single gate and at the wall. Choose an option to see how they close.
          </p>
        ) : (
          <div className={styles.parties}>
            {PARTIES.map(({ key, name, none }) => (
              <div key={key}>
                <h3 className={styles.subtitle}>{name}</h3>
                {design.changes[key].length ? (
                  <ul className={styles.dots}>
                    {design.changes[key].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{none}</p>
                )}
              </div>
            ))}
          </div>
        )}

        <p className={styles.caveat}>
          Sample data with typical values of the resin family. The full check reads parts
          with flat walls, ribs, bosses and openings. Curved parts open in the 3D view today,
          and their full check follows.
        </p>
      </div>
    </section>
  );
}
