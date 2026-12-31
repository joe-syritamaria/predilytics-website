import ChangeExample from "./components/ChangeExample";
import DesignEnvelope from "./components/DesignEnvelope";
import Hero from "./components/Hero";
import Pilot from "./components/Pilot";
import Pricing from "./components/Pricing";
import Problem from "./components/Problem";
import Questions from "./components/Questions";
import Savings from "./components/Savings";
import styles from "./DesignProver.module.css";

export default function DesignProverPage() {
  return (
    <div className={styles.page}>
      <Hero />
      <Problem />
      <ChangeExample />
      <DesignEnvelope />
      <Questions />
      <Savings />
      <Pilot />
      <Pricing />
    </div>
  );
}
