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
import { PILOT_LINK } from "../contact";
import page from "../DesignProver.module.css";
import styles from "./Online.module.css";

/* PLACEHOLDER. The application takes the place of this component.
   It gets `onHelp(taskId)`, which opens the user guide beside it at that task; ids are in ../guide.ts.
   Sign-in and checkout come before it: show them here until the visitor may work, then the application. */

const STEPS = [
  { Icon: FolderOpen, name: "Project files", help: "prepare-files" },
  { Icon: FlaskConical, name: "Resin and gate", help: "run-part-check" },
  { Icon: Box, name: "Molded part", help: "read-result" },
  { Icon: Layers, name: "Mold design", help: "check-mold" },
  { Icon: Factory, name: "Molding cell", help: "check-cell" },
  { Icon: Award, name: "Certificate", help: "release-design" },
  { Icon: FileDown, name: "Report download", help: "download-report" },
];

export default function Workspace({ onHelp }: { onHelp: (task: string) => void }) {
  return (
    <div className={styles.frame}>
      <nav className={styles.steps} aria-label="Steps of a project, with help">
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

      <div className={styles.stage}>
        <p className={page.tag}>Coming soon</p>
        <h2 className={page.heading}>The application opens here</h2>
        <p>
          You will sign in, upload a 3D CAD model and follow the steps of your project.
          Until then, choose a step in the list to see how it works.
        </p>
        <div className={styles.stageActions}>
          <button type="button" className={`${page.button} ${page.quiet}`} onClick={() => onHelp("how-it-works")}>
            How it works
          </button>
          <a href={PILOT_LINK} className={`${page.button} ${page.quiet}`}>
            Discuss a pilot
          </a>
        </div>
      </div>
    </div>
  );
}
