import type { Metadata } from "next";
import styles from "../ToolingProver.module.css";
import OnlineApp from "./OnlineApp";

export const metadata: Metadata = {
  title: "GEMLA Tooling Prover Online | Predilytics",
  description: "Check a customer part for feasibility, mold flow and DFM on the website, with a user guide beside your work.",
};

export default function ToolingProverOnlinePage() {
  return (
    <div className={styles.page}>
      <OnlineApp />
    </div>
  );
}
