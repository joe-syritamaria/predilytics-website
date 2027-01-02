import { QUOTE_VALUES } from "../sample";
import styles from "../ToolingProver.module.css";

const COLUMNS = [
  { title: "For the tooling quote", rows: QUOTE_VALUES.tool },
  { title: "For the piece-part quote", rows: QUOTE_VALUES.piece },
];

export default function QuoteHandoff() {
  return (
    <section className={styles.band} aria-labelledby="quote-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="quote-title" className={styles.title}>
            Tooling opens a final part with its numbers
          </h2>
          <p className={styles.lead}>
            When the customer&rsquo;s last revision is clear, the same report goes to the
            tooling engineer. The quote can start from these values, here from option A of
            the sample.
          </p>
        </div>

        <div className={styles.pair}>
          {COLUMNS.map(({ title, rows }) => (
            <div key={title} className={styles.stack}>
              <h3 className={styles.heading}>{title}</h3>
              <dl className={styles.needs}>
                {rows.map(({ name, value }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className={styles.caveat}>
          Cavitation, tool steel, runner and price stay with your tooling engineer. First
          samples confirm shrinkage and warpage.
        </p>
      </div>
    </section>
  );
}
