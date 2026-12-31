import type { Metadata } from "next";
import ComingSoon from "../components/ComingSoon";
import styles from "../DesignProver.module.css";

export const metadata: Metadata = {
  title: "GEMLA Design-Prover Downloads | Predilytics",
  description: "The desktop edition and the portable package of GEMLA Design-Prover for Windows.",
};

const PACKAGES = [
  {
    name: "Desktop edition",
    file: "Windows installer (.exe)",
    text: "One setup file. It opens in its own window, installs for one user and needs no administrator.",
  },
  {
    name: "Portable package",
    file: "Windows package (.zip)",
    text: "One folder with one program file. It runs from where you put it, with nothing to install.",
  },
];

const STEPS = [
  "Download the setup file and run it, or unpack the zip file into a folder.",
  "Run the installation check. It takes every example to its release on your computer.",
  "Open an example and follow a mold design from its files to its certificate.",
  "Start a project with your own STEP model, tables and company standard.",
];

const NEEDS = [
  { name: "System", what: "Windows 11, 64-bit" },
  { name: "Memory", what: "8 GB" },
  { name: "Disk", what: "1 GB" },
  { name: "Graphics", what: "No graphics card needed" },
];

const IT_ANSWERS = [
  {
    name: "Your data",
    what: "CAD models, tables, standards and reports stay in your project folder. They remain there when the program is removed.",
  },
  {
    name: "Network",
    what: "Checks run on your computer, and other computers cannot reach the program. A license is activated with or without internet.",
  },
  {
    name: "File check",
    what: "Every package comes with SHA-256 checksums and a list of the components inside.",
  },
];

export default function DesignProverDownloadsPage() {
  return (
    <div className={styles.page}>
      <section className={styles.band} aria-labelledby="downloads-title">
        <div className={styles.wrap}>
          <div className={styles.intro}>
            <h1 id="downloads-title" className={styles.title}>
              GEMLA <span className={styles.whole}>Design-Prover</span> downloads
            </h1>
            <p className={styles.lead}>
              Two ways to run the same program on Windows. Choose the one that
              suits your computer.
            </p>
          </div>

          <div className={styles.packages}>
            {PACKAGES.map(({ name, file, text }) => (
              <div key={name} className={styles.card}>
                <h2 className={styles.planName}>{name}</h2>
                <p className={styles.fileName}>{file}</p>
                <p>{text}</p>
                <ComingSoon what={`${name}, ${file}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.band} aria-label="Setup and requirements">
        <div className={`${styles.wrap} ${styles.pair}`}>
          <div className={styles.stack}>
            <h2 className={styles.heading}>Setup in four steps</h2>
            <ol className={styles.path}>
              {STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className={styles.stack}>
            <h2 className={styles.heading}>What you need</h2>
            <dl className={styles.needs}>
              {NEEDS.map(({ name, what }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.band} aria-label="For IT, and support">
        <div className={`${styles.wrap} ${styles.pair}`}>
          <div className={styles.stack}>
            <h2 className={styles.heading}>For your IT department</h2>
            <dl className={styles.answers}>
              {IT_ANSWERS.map(({ name, what }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.stack}>
            <h2 className={styles.heading}>Need help?</h2>
            <p>
              Write to our support team and include your organization name.
            </p>
            <a
              href="mailto:support@predilyticsinc.com?subject=GEMLA%20Design-Prover"
              className={`${styles.button} ${styles.quiet}`}
            >
              Contact support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
