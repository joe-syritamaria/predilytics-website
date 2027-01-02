"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck, Copy } from "lucide-react";
import styles from "../ToolingProver.module.css";

/* Three rules of the report (RL-01, RL-02 and TH-02 of edition D1) on one cross-section. */
const LEAST_DRAFT = 1; // degrees on every wall along the opening direction
const DRAFT_PER_MIL = 1.5; // degrees for every 0.001 in of texture depth
const WEB_IN_WALLS = 2; // width of the plastic between two openings, in wall thicknesses

const SLIDERS = [
  { key: "wall", label: "Wall thickness", min: 1.5, max: 4, step: 0.1 },
  { key: "draft", label: "Draft of the side walls", min: 0, max: 6, step: 0.25 },
  { key: "texture", label: "Texture depth", min: 0, max: 4, step: 0.5 },
  { key: "web", label: "Web between the openings", min: 2, max: 10, step: 0.5 },
] as const;

type Values = Record<(typeof SLIDERS)[number]["key"], number>;

const mm = (value: number) => `${value.toFixed(1)} mm`;
const degrees = (value: number) => `${Number(value.toFixed(2))}°`;
const inches = (mils: number) => (mils ? `${(mils / 1000).toFixed(4)} in` : "none");
const PRINT = { wall: mm, draft: degrees, texture: inches, web: mm };

/* The cross-section, 1 mm = 7 units: a hood 62 mm wide and 32 mm high, open at the bottom. */
const U = 7;
function Section({ wall, draft, texture, web, draftOk, webOk }: Values & { draftOk: boolean; webOk: boolean }) {
  const [width, height, opening] = [62 * U, 32 * U, 13 * U];
  const t = wall * U;
  const lean = Math.tan((draft * Math.PI) / 180) * height;
  const left = 54;
  const top = 54;
  const bottom = top + height;
  const right = left + width;
  const middle = (left + right) / 2;
  const half = (web * U) / 2;
  const inner = lean * (1 - t / height);

  const leftWall = `M${left} ${top} L${left - lean} ${bottom} H${left - lean + t} L${left + t - lean + inner} ${top + t} H${middle - half - opening} V${top} Z`;
  const rightWall = `M${right} ${top} L${right + lean} ${bottom} H${right + lean - t} L${right - t + lean - inner} ${top + t} H${middle + half + opening} V${top} Z`;

  return (
    <svg viewBox="0 0 574 330" role="img" aria-label="Cross-section of a part with two openings in the top wall" className={styles.drawing}>
      <g className={styles.opening}>
        <path d={`M${right + 52} ${bottom - 60} V${top + 20} m-7 12 l7 -12 l7 12`} />
        <text x={right + 52} y={bottom - 40} textAnchor="middle">
          opens
        </text>
      </g>
      <path d={leftWall} className={styles.plastic} />
      <path d={rightWall} className={styles.plastic} />
      <rect x={middle - half} y={top} width={2 * half} height={t} className={webOk ? styles.plastic : styles.flagged} />

      {/* outer faces, rough where they carry a texture */}
      {[
        [left, left - lean],
        [right, right + lean],
      ].map(([x1, x2]) => (
        <line
          key={x1}
          x1={x1}
          y1={top}
          x2={x2}
          y2={bottom}
          className={draftOk ? styles.faceOk : styles.faceBad}
          strokeWidth={3 + texture}
          strokeDasharray={texture ? "3 3" : undefined}
        />
      ))}
      <path d={`M${left} ${top} V${bottom + 12}`} className={styles.guide} />
      <text x={left + 4} y={bottom + 28} className={styles.tagText}>
        draft {degrees(draft)}
      </text>

      <path d={`M${middle - half} ${top - 10} v-10 H${middle + half} v10`} className={styles.guide} />
      <text x={middle} y={top - 28} textAnchor="middle" className={styles.tagText}>
        web {mm(web)}
      </text>
    </svg>
  );
}

export default function RuleTryout() {
  const [values, setValues] = useState<Values>({ wall: 2.5, draft: 1, texture: 2, web: 4 });
  const [copied, setCopied] = useState("");

  const { wall, draft, texture, web } = values;
  const textureDraft = texture * DRAFT_PER_MIL;
  const needed = Math.max(LEAST_DRAFT, textureDraft);
  const leastWeb = WEB_IN_WALLS * wall;

  const rules = [
    {
      name: "The part releases from the cavity",
      ok: draft >= LEAST_DRAFT,
      why: `At least ${degrees(LEAST_DRAFT)} of draft on every wall along the opening direction.`,
    },
    {
      name: "The texture releases without drag marks",
      ok: draft >= textureDraft,
      why: texture
        ? `${degrees(DRAFT_PER_MIL)} for every 0.001 in of texture depth, so ${degrees(textureDraft)} here.`
        : "No texture on this wall.",
    },
    {
      name: "The melt passes between the openings",
      ok: web >= leastWeb - 1e-9,
      why: `The web is at least two walls wide, so ${mm(leastWeb)} here.`,
    },
  ];
  const draftOk = rules[0].ok && rules[1].ok;
  const webOk = rules[2].ok;

  const requests = [
    !draftOk &&
      `Draft of the side walls: at least ${degrees(needed)}${texture && textureDraft >= LEAST_DRAFT ? ` for a texture ${inches(texture)} deep` : ""} (now ${degrees(draft)}).`,
    !webOk && `Web between the two openings: at least ${mm(leastWeb)}, twice the wall thickness (now ${mm(web)}).`,
  ].filter((line): line is string => Boolean(line));

  const message = requests.length
    ? `We checked your part for injection molding. Please change before we quote the tool:\n${requests
        .map((line, index) => `${index + 1}. ${line}`)
        .join("\n")}\nThen send us the revised STEP file.`
    : "We checked these points of your part for injection molding. They are ready for the tooling quote.";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(message);
    } catch {
      setCopied("");
    }
  };

  return (
    <section className={styles.band} aria-labelledby="rules-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="rules-title" className={styles.title}>
            See why a feature gets flagged
          </h2>
          <p className={styles.lead}>
            Three of the rules in the report, on one cross-section. Move a slider: the
            verdict and the request to your customer follow.
          </p>
        </div>

        <div className={`${styles.split} ${styles.tryout}`}>
          <div className={styles.bench}>
            <Section {...values} draftOk={draftOk} webOk={webOk} />
            <div className={`${styles.sliders} ${styles.four}`}>
              {SLIDERS.map(({ key, label, min, max, step }) => (
                <label key={key} className={styles.slider}>
                  <span>
                    {label} <output>{PRINT[key](values[key])}</output>
                  </span>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={values[key]}
                    aria-valuetext={PRINT[key](values[key])}
                    onChange={({ target }) => setValues((before) => ({ ...before, [key]: target.valueAsNumber }))}
                  />
                </label>
              ))}
            </div>
          </div>

          <div className={styles.verdicts}>
            <div role="status">
              <ul>
                {rules.map(({ name, ok, why }) => (
                  <li key={name}>
                    {ok ? (
                      <CircleCheck size={24} className={styles.proved} aria-label="Met" />
                    ) : (
                      <CircleAlert size={24} className={styles.again} aria-label="Needs a change" />
                    )}
                    <div>
                      <strong>{name}</strong>
                      <p>{why}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.request}>
              <h3 className={styles.subtitle}>To your customer</h3>
              <p>{message}</p>
              <button type="button" onClick={handleCopy} className={`${styles.button} ${styles.quiet}`}>
                <Copy size={18} aria-hidden="true" />
                {copied === message ? "Copied" : "Copy the message"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
