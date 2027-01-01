import styles from "../DesignProver.module.css";

const QUESTIONS = [
  {
    question: "Does this mold design meet the standard of the company that will use it?",
    who: "Toolmaker, molder, customer",
    result: "A decision for each standard, with deviations, proposed corrections and open data",
  },
  {
    question: "Does the mold fit this molding cell over the whole process window?",
    who: "Molder: planning and process engineering",
    result: "A decision, a confirmed cycle with its reason, and the requirements for any other machine",
  },
  {
    question: "What does this change affect, and which option suits it best?",
    who: "Product designer, mold maker, molder, customer",
    result: "A DFM report with affected and kept properties and up to three simulated options",
  },
  {
    question: "Can we verify the limits on each tool?",
    who: "Program and variant planning",
    result: "A certified range, with the requirement that limits each side",
  },
  {
    question: "Can someone else check the result independently?",
    who: "Customer, auditor",
    result: "Certified by the Lean proof checker",
  },
];

const DECISIONS = [
  { name: "PASS", color: "proved", note: "ECO requirements supported." },
  { name: "FAIL", color: "stop", note: "Geometry violation detected." },
  { name: "UNRESOLVED", color: "again", note: "Flag for physical review." },
];

export default function Questions() {
  return (
    <section className={styles.band} aria-labelledby="questions-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h2 id="questions-title" className={styles.title}>
            A verification layer for existing engineering tools
          </h2>
          <p className={styles.lead}>
            Design-Prover reads 3D CAD models, BOMs and material datasheets,
            validates them against tooling standards, and reports decisions an
            engineer can read. It starts by evaluating plastics geometry and
            tooling, followed by subsequent operations with their tools and
            fixtures.
          </p>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">The question</th>
              <th scope="col">Who asks it</th>
              <th scope="col">What comes back</th>
            </tr>
          </thead>
          <tbody>
            {QUESTIONS.map(({ question, who, result }) => (
              <tr key={question}>
                <th scope="row">{question}</th>
                <td data-label="Who asks it">{who}</td>
                <td data-label="What comes back">{result}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={styles.decisions}>
          {DECISIONS.map(({ name, color, note }) => (
            <p key={name}>
              <strong className={styles[color]}>{name}</strong>
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
