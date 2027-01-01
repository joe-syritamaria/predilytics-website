import type { Metadata } from "next";
import styles from "../DesignProver.module.css";
import OnlineApp from "./OnlineApp";

export const metadata: Metadata = {
  title: "GEMLA Design-Prover Online | Predilytics",
  description: "Use GEMLA Design-Prover on the website, with a user guide beside your work.",
};

export default function DesignProverOnlinePage() {
  return (
    <div className={styles.page}>
      <OnlineApp />
    </div>
  );
}
