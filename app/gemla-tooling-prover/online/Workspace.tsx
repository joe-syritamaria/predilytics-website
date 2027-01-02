import {
  Box,
  CircleHelp,
  ClipboardCheck,
  FileDown,
  FlaskConical,
  FolderOpen,
  Send,
  Wrench,
} from "lucide-react";
import styles from "./Online.module.css";

/* The application: public/gemla-tooling-prover/online-app.html, a copy of the one of GEMLA Design-Prover
   with the name, texts and price of this product. It takes theme and font from this page, sets the height
   of its frame, and keeps the open part in the address as #project=... */
const APP = "/gemla-tooling-prover/online-app.html";

/* `onHelp(taskId)` opens the user guide at that task; ids are in ../guide.ts. */
const STEPS = [
  { Icon: FolderOpen, name: "Customer part", help: "prepare-part" },
  { Icon: Box, name: "Upload and 3D view", help: "upload-part" },
  { Icon: FlaskConical, name: "Resin and gate", help: "run-check" },
  { Icon: ClipboardCheck, name: "Feasibility result", help: "read-result" },
  { Icon: FileDown, name: "DFM report", help: "download-report" },
  { Icon: Send, name: "Send to customer", help: "send-to-customer" },
  { Icon: Wrench, name: "Tooling quote", help: "hand-to-tooling" },
];

export default function Workspace({ onHelp }: { onHelp: (task: string) => void }) {
  return (
    <div className={styles.frame}>
      <nav className={styles.steps} aria-label="Steps of a customer part, with help">
        <ol>
          {STEPS.map(({ Icon, name, help }) => (
            <li key={name}>
              <button type="button" onClick={() => onHelp(help)} aria-label={`${name}: show the steps in the guide`}>
                <Icon size={20} aria-hidden="true" className={styles.stepIcon} />
                {name}
                <CircleHelp size={18} aria-hidden="true" className={styles.stepHelp} />
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <iframe src={APP} title="GEMLA Tooling Prover" className={styles.application} />
    </div>
  );
}
