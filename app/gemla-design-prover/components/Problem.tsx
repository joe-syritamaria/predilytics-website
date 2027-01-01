import { ArrowDown, Layers, MonitorCheck, UserCheck } from "lucide-react";
import styles from "../DesignProver.module.css";

/* Each problem, and what Design-Prover brings to it. */
const PAIRS = [
  {
    problem: "Design knowledge is fragmented",
    detail:
      "CAD revisions, simulations and prior decisions sit in databases across multiple companies.",
    Icon: Layers,
    answer: "Beside the tools you use",
    how: "Works alongside CAD, CAE and PLM, and does not replace them.",
  },
  {
    problem: "Downstream impact is difficult to isolate",
    detail:
      "An added feature can affect downstream tooling, locators, clamps, inspection gauges and assembly interfaces.",
    Icon: MonitorCheck,
    answer: "On your own computer",
    how: "With the desktop application, CAD models, tables, standards and reports stay in your project folder.",
  },
  {
    problem: "Repeated reviews consume capacity",
    detail: "Low confidence due to surprises late in the change process.",
    Icon: UserCheck,
    answer: "With your engineers",
    how: "GEMLA Design-Prover speeds up the decision-making process and enables faster implementation.",
  },
];

export default function Problem() {
  return (
    <section className={styles.band} aria-labelledby="problem-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="problem-title" className={styles.title}>
            A small design change can trigger a large review
          </h2>
          <p className={styles.lead}>
            Why? Engineering teams must establish if existing tooling is able to
            produce every product variant.
          </p>
        </div>

        <div className={styles.pairs}>
          {PAIRS.map(({ problem, detail, Icon, answer, how }) => (
            <div key={problem} className={styles.match}>
              <div>
                <h3 className={styles.subtitle}>{problem}</h3>
                <p>{detail}</p>
              </div>
              <ArrowDown size={34} aria-hidden="true" className={styles.arrow} />
              <div className={styles.answer}>
                <Icon size={26} aria-hidden="true" className={styles.icon} />
                <h3 className={styles.subtitle}>{answer}</h3>
                <p>{how}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
