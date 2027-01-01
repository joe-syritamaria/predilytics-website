"use client";

import Image from "next/image";
import { useState } from "react";
import type { CSSProperties } from "react";
import { CircleCheck, Flag, ScanSearch, Wrench } from "lucide-react";
import styles from "../DesignProver.module.css";

const BASELINE = [
  { Icon: CircleCheck, color: "proved", name: "Reuse", what: "Unchanged datum and material evidence" },
  { Icon: ScanSearch, color: "again", name: "Recheck", what: "Core and cavity geometry, ejectors, gauge" },
  { Icon: Flag, color: "open", name: "Escalate", what: "Insufficient steel or invalidated evidence" },
];

/* The numbers stand on the picture as well, see MARKS. */
const REWORK = [
  { number: 1, name: "Cavity insert", what: "Cut a wider pocket for the shoulder, with slots for its two ribs" },
  { number: 2, name: "Core pin", what: "Move it with the screw hole" },
  { number: 3, name: "Ejector pins", what: "Add two under the shoulder, drilled through the core insert and the ejector plate" },
];

/* Where each number sits on the revision, in percent of the picture. */
const MARKS = [
  { number: 1, x: 58.5, y: 29 },
  { number: 3, x: 89.5, y: 15.5 },
  { number: 2, x: 90, y: 24.5 },
  { number: 3, x: 89.5, y: 33.5 },
  { number: 4, x: 62.5, y: 41 },
];

const SHOW_BASELINE = 94;
const SHOW_REVISION = 6;
const TURN = 58; // the changed feature is in view once the line passes this point

export default function ChangeExample() {
  const [line, setLine] = useState(SHOW_BASELINE);
  const revised = line <= TURN;

  return (
    <section id="example" className={styles.band} aria-labelledby="example-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="example-title" className={styles.title}>
            Modify the part, optimize the implementation
          </h2>
          <p className={styles.lead}>
            See how the mounting feature changes by dragging the line and compare
            both designs.
          </p>
        </div>

        <div className={styles.split}>
          <figure className={styles.figure}>
            <div className={styles.compare} style={{ "--at": `${line}%` } as CSSProperties}>
              <Image
                src="/images/design-prover/tooling-baseline.jpg"
                alt="Baseline design: a molded housing on its core insert, with a small mounting tab at the upper right, ejector pins and cooling lines"
                fill
                sizes="(max-width: 1040px) 100vw, 760px"
              />
              <div className={styles.revision}>
                <Image
                  src="/images/design-prover/tooling-revision.jpg"
                  alt="Proposed revision: a larger, ribbed mounting tab, its moved core pin and two added ejector pins, all in amber"
                  fill
                  sizes="(max-width: 1040px) 100vw, 760px"
                />
                {MARKS.map(({ number, x, y }) => (
                  <span
                    key={`${x}-${y}`}
                    className={`${styles.spot} ${number === 4 ? styles.query : ""}`}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    aria-hidden="true"
                  >
                    {number}
                  </span>
                ))}
              </div>
              <input
                className={styles.divider}
                type="range"
                min={0}
                max={100}
                value={line}
                onChange={(event) => setLine(event.target.valueAsNumber)}
                aria-label="Compare the baseline design with the proposed revision"
                aria-valuetext={`${revised ? "Proposed revision" : "Baseline design"}, line at ${line}%`}
              />
            </div>
            <figcaption className={styles.sides}>
              <span>
                <strong>Baseline design</strong> Existing evidence
              </span>
              <span>
                <strong>Proposed revision</strong> Changed geometry highlighted
              </span>
            </figcaption>
          </figure>

          <div className={styles.stack}>
            <div className={styles.switch} role="group" aria-label="Design shown">
              <button type="button" aria-pressed={!revised} onClick={() => setLine(SHOW_BASELINE)}>
                Baseline
              </button>
              <button type="button" aria-pressed={revised} onClick={() => setLine(SHOW_REVISION)}>
                Revision
              </button>
            </div>

            {/* both legends share one cell, so the page keeps its height as they change */}
            <div className={styles.legends}>
              <div className={revised ? styles.waiting : undefined}>
                <h3 className={styles.subtitle}>Targeted review</h3>
                <dl className={styles.review}>
                  {BASELINE.map(({ Icon, color, name, what }) => (
                    <div key={name}>
                      <dt>
                        <Icon size={22} aria-hidden="true" className={styles[color]} />
                        {name}
                      </dt>
                      <dd>{what}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className={revised ? undefined : styles.waiting}>
                <h3 className={styles.subtitle}>What changes on the mold</h3>
                <dl className={styles.review}>
                  <div>
                    <dt>
                      <CircleCheck size={22} aria-hidden="true" className={styles.proved} />
                      Reuse
                    </dt>
                    <dd>Mold base, guide pins, cooling lines and the rest of the cavity</dd>
                  </div>
                  <div>
                    <dt>
                      <Wrench size={22} aria-hidden="true" className={styles.again} />
                      Rework
                    </dt>
                    {REWORK.map(({ number, name, what }) => (
                      <dd key={number} className={styles.task}>
                        <span className={styles.spot}>{number}</span>
                        <span>
                          <strong>{name}</strong> {what}
                        </span>
                      </dd>
                    ))}
                  </div>
                  <div>
                    <dt>
                      <Flag size={22} aria-hidden="true" className={styles.open} />
                      Escalate
                    </dt>
                    <dd className={styles.task}>
                      <span className={`${styles.spot} ${styles.query}`}>4</span>
                      <span>
                        <strong>Steel thickness</strong> Insufficient steel between
                        the new pin holes and the cooling line
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <p className={styles.caveat}>
              Illustrative design and dependency outcome, not an actual tooling
              certification.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
