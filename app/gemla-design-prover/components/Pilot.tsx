import { PILOT_LINK } from "../contact";
import styles from "../DesignProver.module.css";

const FIGURES = [
  { value: "33,561", what: "mathematical declarations accepted by the Lean kernel" },
  { value: "10.8×", what: "smaller raw context certificate than the ordinary GEMLA representation" },
  { value: "6.22×", what: "faster incremental extension in the author-machine benchmark" },
];

const STEPS = [
  { name: "Map", text: "One assembly, its fixture and available revisions." },
  { name: "Certify", text: "Establish the baseline requirements and evidence." },
  { name: "Benchmark", text: "Test 20–50 changes, including held-out and incompatible cases." },
];

export default function Pilot() {
  return (
    <section id="pilot" className={styles.band} aria-label="Research and pilot">
      <div className={`${styles.wrap} ${styles.pair}`}>
        <div className={styles.stack}>
          <h2 className={styles.title}>
            Built on research in reusable mathematical proofs
          </h2>
          <p className={styles.lead}>
            GEMLA-CSCR experiments support the architecture. Industrial validation
            is the next step.
          </p>
          <dl className={styles.figures}>
            {FIGURES.map(({ value, what }) => (
              <div key={value}>
                <dt>{what}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.caveat}>
            Reported internal CSCR research (FB-HI, FC8). These results are
            mathematical benchmarks, not CAD performance claims.
          </p>
        </div>

        <div className={styles.stack}>
          <h2 className={styles.title}>
            Start with one <span className={styles.whole}>repeat-change</span> workflow
          </h2>
          <p className={styles.lead}>
            A controlled design-partner pilot measures performance against your
            existing process.
          </p>
          <ol className={styles.path}>
            {STEPS.map(({ name, text }) => (
              <li key={name}>
                <strong>{name}</strong>
                {text}
              </li>
            ))}
          </ol>
          <p>
            Success is measured in engineer-hours, cycle time, evidence reuse and
            zero false PASS outcomes on the pilot set.
          </p>
          <div className={styles.call}>
            <p>
              We are looking for industrial design partners in automotive tooling,
              fixtures and customized manufacturing.
            </p>
            <a href={PILOT_LINK} className={styles.button}>
              Discuss a pilot
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
