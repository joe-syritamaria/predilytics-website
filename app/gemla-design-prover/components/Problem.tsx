import styles from "../DesignProver.module.css";

const POINTS = [
  {
    title: "Design knowledge is fragmented",
    text: "CAD revisions, simulations and decisions sit in separate files and systems.",
  },
  {
    title: "Downstream impact is difficult to isolate",
    text: "A new feature can affect dies, locators, clamps, inspection gauges and assembly interfaces.",
  },
  {
    title: "Repeated reviews consume capacity",
    text: "Teams may repeat checks or discover incompatibilities late in the change process.",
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
            Engineering teams must establish whether existing tooling still works
            for each product variant.
          </p>
        </div>

        <div className={styles.points}>
          {POINTS.map(({ title, text }) => (
            <div key={title}>
              <h3 className={styles.subtitle}>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
