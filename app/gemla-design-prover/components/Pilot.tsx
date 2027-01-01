import { PILOT_LINK } from "../contact";
import styles from "../DesignProver.module.css";

export default function Pilot() {
  return (
    <section id="pilot" className={styles.band} aria-label="Research and pilot">
      <div className={`${styles.wrap} ${styles.pair}`}>
        <div className={styles.stack}>
          <h2 className={styles.title}>
            Built on research in reusable mathematical proofs
          </h2>
          <p className={styles.lead}>
            GEMLA Design-Prover enables algorithmic ECOs. Lean proof is an
            AI-accepted methodology.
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
          <a href={PILOT_LINK} className={styles.button}>
            Discuss a pilot
          </a>
        </div>
      </div>
    </section>
  );
}
