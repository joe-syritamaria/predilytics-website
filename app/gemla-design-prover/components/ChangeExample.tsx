"use client";

import Image from "next/image";
import { useState } from "react";
import type { CSSProperties } from "react";
import { CircleCheck, Flag, ScanSearch } from "lucide-react";
import styles from "../DesignProver.module.css";

const REVIEW = [
  { Icon: CircleCheck, color: "proved", name: "Reuse", what: "Unchanged datum and material evidence" },
  { Icon: ScanSearch, color: "again", name: "Recheck", what: "Core and cavity geometry, ejectors, gauge" },
  { Icon: Flag, color: "open", name: "Escalate", what: "Missing or invalidated evidence" },
];

export default function ChangeExample() {
  const [line, setLine] = useState(50);

  return (
    <section id="example" className={styles.band} aria-labelledby="example-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="example-title" className={styles.title}>
            Change the part, not the entire review
          </h2>
          <p className={styles.lead}>
            A mounting feature changes in an injection-mold cavity. Drag the line
            to compare both designs.
          </p>
        </div>

        <div className={styles.split}>
          <figure className={styles.figure}>
            <div className={styles.compare} style={{ "--at": `${line}%` } as CSSProperties}>
              <Image
                src="/images/design-prover/housing-baseline.jpg"
                alt="Baseline design: a molded housing on its core, with a small mounting tab at the upper right"
                fill
                sizes="(max-width: 1040px) 100vw, 760px"
              />
              <Image
                src="/images/design-prover/housing-revision.jpg"
                alt="Proposed revision: the same housing with a larger, ribbed mounting tab, shown in amber"
                fill
                sizes="(max-width: 1040px) 100vw, 760px"
                className={styles.revision}
              />
              <span className={styles.side} aria-hidden="true">
                Baseline
              </span>
              <span className={styles.side} aria-hidden="true">
                Revision
              </span>
              <input
                className={styles.divider}
                type="range"
                min={0}
                max={100}
                value={line}
                onChange={(event) => setLine(event.target.valueAsNumber)}
                aria-label="Compare the baseline design with the proposed revision"
                aria-valuetext={`Baseline design on ${line}% of the picture`}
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
            <h3 className={styles.subtitle}>Targeted review</h3>
            <dl className={styles.review}>
              {REVIEW.map(({ Icon, color, name, what }) => (
                <div key={name}>
                  <dt>
                    <Icon size={22} aria-hidden="true" className={styles[color]} />
                    {name}
                  </dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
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
