import styles from "../DesignProver.module.css";
import ComingSoon from "./ComingSoon";

const PLANS = [
  {
    name: "Pay per report",
    where: "On the website",
    text: "Use GEMLA Design-Prover on the website and pay for each report you download.",
  },
  {
    name: "30-day access",
    where: "On the website",
    text: "Use GEMLA Design-Prover on the website for 30 days, with unlimited report downloads.",
  },
  {
    name: "Enterprise",
    where: "Desktop application",
    text: "A perpetual license with a one-time payment, including the desktop application download.",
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
            Three ways to use GEMLA Design-Prover, online or on your own computer.
          </p>
        </div>

        <div className={styles.plans}>
          {PLANS.map(({ name, where, text }) => (
            <div key={name} className={styles.card}>
              <h3 className={styles.planName}>{name}</h3>
              <p className={styles.fileName}>{where}</p>
              <p>{text}</p>
              <p className={styles.price}>Price to be determined</p>
              <ComingSoon what={name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
