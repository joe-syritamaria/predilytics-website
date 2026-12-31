import { Layers, MonitorCheck, UserCheck } from "lucide-react";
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
    question: "Which designs stay within this tooling?",
    who: "Program and variant planning",
    result: "A certified range, with the requirement that limits each side",
  },
  {
    question: "Can someone else check the result independently?",
    who: "Customer, auditor",
    result: "A certificate that the Lean proof checker verifies on its own",
  },
];

const DECISIONS = [
  { name: "PASS", color: "proved", note: "ECO requirements supported." },
  { name: "FAIL", color: "stop", note: "Geometry violation detected." },
  { name: "UNRESOLVED", color: "again", note: "Flag for physical review." },
];

const FACTS = [
  {
    Icon: Layers,
    title: "Beside the tools you use",
    text: "Works alongside CAD, CAE and PLM, and does not replace them.",
  },
  {
    Icon: MonitorCheck,
    title: "On your own computer",
    text: "CAD models, tables, standards and reports stay in your project folder.",
  },
  {
    Icon: UserCheck,
    title: "With your engineers",
    text: "A certificate supports the decision. The release for production stays with the responsible engineers.",
  },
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
            Design-Prover reads your STEP model, tables and data sheets, checks them
            against your own standard, and answers with a decision an engineer can
            read. It starts with injection mold tooling, followed by sheet metal
            parts with their tools and fixtures.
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

        <div className={styles.points}>
          {FACTS.map(({ Icon, title, text }) => (
            <div key={title}>
              <Icon size={26} aria-hidden="true" className={styles.icon} />
              <h3 className={styles.subtitle}>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <p className={styles.caveat}>
          In development, and shown on illustrative products so far. Results depend
          on complete dependency accounting, valid evidence and declared assumptions.
        </p>
      </div>
    </section>
  );
}
