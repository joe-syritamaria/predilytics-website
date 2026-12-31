import styles from "../DesignProver.module.css";

/* Stands where a download or pricing button will be. `what` tells screen readers which one. */
export default function ComingSoon({ what }: { what: string }) {
  return (
    <button type="button" disabled aria-label={`${what}: coming soon`} className={styles.soon}>
      Coming soon
    </button>
  );
}
