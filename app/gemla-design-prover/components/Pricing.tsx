import { Check } from "lucide-react";
import styles from "../DesignProver.module.css";
import ComingSoon from "./ComingSoon";

const INCLUDED = [
  "Your own projects, from files to release",
  "Change orders that reuse evidence",
  "Your company’s own standard",
  "Certified ranges of feasible designs",
  "Options for changes that are still a concept",
  "Certificates that customers and auditors can verify",
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.band} aria-labelledby="pricing-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="pricing-title" className={styles.title}>
            Pricing
          </h2>
          <p className={styles.lead}>
            One plan for engineering teams, with everything Design-Prover does.
          </p>
        </div>

        <div className={`${styles.card} ${styles.plan}`}>
          <div className={styles.offer}>
            <h3 className={styles.planName}>Enterprise</h3>
            <p>
              Certify your own designs, and carry the evidence through every
              change.
            </p>
            <ComingSoon what="Enterprise plan" />
          </div>
          <ul className={styles.included}>
            {INCLUDED.map((item) => (
              <li key={item}>
                <Check size={20} aria-hidden="true" className={styles.proved} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
