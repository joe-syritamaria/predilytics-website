import Link from "next/link";
import { ENTERPRISE_LINK } from "../contact";
import { ONLINE_PAGE, PLANS } from "../plans";
import styles from "../DesignProver.module.css";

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
          {PLANS.map(({ slug, name, where, text, price, unit }) => (
            <div key={slug} className={styles.card}>
              <h3 className={styles.planName}>{name}</h3>
              <p className={styles.fileName}>
                {where}
                {slug !== "enterprise" && <span className={styles.tag}>Coming soon</span>}
              </p>
              <p className={styles.price}>
                <strong>{price}</strong> {unit}
              </p>
              <p>{text}</p>
              {slug === "enterprise" ? (
                <a href={ENTERPRISE_LINK} className={`${styles.button} ${styles.choose}`}>
                  Discuss enterprise pricing
                </a>
              ) : (
                <Link
                  href={`${ONLINE_PAGE}?plan=${slug}`}
                  className={`${styles.button} ${styles.quiet} ${styles.choose}`}
                  aria-label={`Preview the online app: ${name}`}
                >
                  Preview the online app
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
