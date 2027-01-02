import Hero from "./components/Hero";
import Pricing from "./components/Pricing";
import QuoteHandoff from "./components/QuoteHandoff";
import RfqLoop from "./components/RfqLoop";
import RuleTryout from "./components/RuleTryout";
import SampleReport from "./components/SampleReport";
import Savings from "./components/Savings";
import styles from "./ToolingProver.module.css";

export default function ToolingProverPage() {
  return (
    <div className={styles.page}>
      <Hero />
      <RfqLoop />
      <SampleReport />
      <RuleTryout />
      <QuoteHandoff />
      <Savings />
      <Pricing />
    </div>
  );
}
