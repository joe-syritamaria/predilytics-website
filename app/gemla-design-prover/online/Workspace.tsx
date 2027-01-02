import {
  Award,
  Box,
  CircleHelp,
  Factory,
  FileDown,
  FlaskConical,
  FolderOpen,
  Layers,
} from "lucide-react";
import styles from "./Online.module.css";

/* The application. It is one file, made from the product repository (online/build.py):
   public/gemla-design-prover/online-app.html. To update it, replace that file.
   It takes theme and font from this page, sets the height of its frame, and keeps the open
   project in the address as #project=... Checkout returns to this page. */
const APP = "/gemla-design-prover/online-app.html";

/* `onHelp(taskId)` opens the user guide at that task; ids are in ../guide.ts.
   A step with `soon` is not in the application yet; remove the word when it is. */
const STEPS = [
  { Icon: FolderOpen, name: "Project files", help: "prepare-files" },
  { Icon: FlaskConical, name: "Resin and gate", help: "run-part-check" },
  { Icon: Box, name: "Molded part", help: "read-result" },
  { Icon: Layers, name: "Mold design", help: "check-mold", soon: true },
  { Icon: Factory, name: "Molding cell", help: "check-cell", soon: true },
  { Icon: Award, name: "Certificate", help: "release-design", soon: true },
  { Icon: FileDown, name: "Report download", help: "download-report" },
];

export default function Workspace({ onHelp }: { onHelp: (task: string) => void }) {
  return (
    <div className={styles.frame}>
      <nav className={styles.steps} aria-label="Steps of a project, with help">
        <ol>
          {STEPS.map(({ Icon, name, help, soon }) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => onHelp(help)}
                aria-label={`${name}${soon ? ", coming soon" : ""}: show the steps in the guide`}
              >
                <Icon size={20} aria-hidden="true" className={styles.stepIcon} />
                <span>
                  {name}
                  {soon && <small className={styles.soon}>Coming soon</small>}
                </span>
                <CircleHelp size={18} aria-hidden="true" className={styles.stepHelp} />
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <iframe src={APP} title="GEMLA Design-Prover" className={styles.application} />
    </div>
  );
}
