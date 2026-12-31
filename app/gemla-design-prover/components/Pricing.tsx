import { Check } from "lucide-react";
import styles from "../DesignProver.module.css";
import ComingSoon from "./ComingSoon";

const PLANS = [
  {
    name: "Free",
    text: "See how a mold design goes from its files to a release.",
    points: ["Three worked examples", "View, export and verify certificates", "Guides and installation check"],
  },
  {
    name: "Certify",
    text: "Certify your own designs, and carry the evidence through every change.",
    points: ["Your own projects, from files to release", "Change orders that reuse evidence", "Your company’s own standard"],
  },
  {
    name: "Certify with envelopes",
    text: "Plan variants and platforms around the tooling you already have.",
    points: ["Everything in Certify", "Certified ranges of feasible designs", "Options for changes that are still a concept"],
  },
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
            Each license is paid once for the number of computers you need and has
            no end date. New versions are included for one year.
          </p>
        </div>

        <div className={styles.plans}>
          {PLANS.map(({ name, text, points }) => (
            <div key={name} className={styles.card}>
              <h3 className={styles.planName}>{name}</h3>
              <p>{text}</p>
              <ul className={styles.included}>
                {points.map((point) => (
                  <li key={point}>
                    <Check size={20} aria-hidden="true" className={styles.proved} />
                    {point}
                  </li>
                ))}
              </ul>
              <ComingSoon what={`${name} plan`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
