"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen } from "lucide-react";
import { PLANS } from "../plans";
import page from "../ToolingProver.module.css";
import GuidePanel from "./GuidePanel";
import styles from "./Online.module.css";
import Workspace from "./Workspace";

const GENERAL = "Check a customer part before it goes to tooling, with the guide beside your work.";

/* Names the plan chosen in Pricing, which arrives in the address as ?plan=report or ?plan=30-days. */
function PlanLine() {
  const chosen = useSearchParams()?.get("plan");
  const plan = PLANS.find(({ slug }) => slug === chosen && slug !== "enterprise");

  return plan ? `${plan.name}: ${plan.price} ${plan.unit}.` : GENERAL;
}

/* The product page: its heading, the place where the application opens, and the guide beside it. */
export default function OnlineApp() {
  const [guideOpen, setGuideOpen] = useState(false);
  const [task, setTask] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const openGuide = (id: string | null) => {
    if (!guideOpen) opener.current = document.activeElement as HTMLElement | null;
    setTask(id);
    setGuideOpen(true);
  };

  const closeGuide = () => {
    setGuideOpen(false);
    opener.current?.focus();
  };

  useEffect(() => {
    if (!guideOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setGuideOpen(false);
      opener.current?.focus();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [guideOpen]);

  return (
    <>
      <div className={`${styles.app} ${guideOpen ? styles.beside : ""}`}>
        <section className={styles.area} aria-labelledby="online-title">
          <div className={styles.head}>
            <div>
              <h1 id="online-title" className={page.title}>
                GEMLA <span className={page.whole}>Tooling Prover</span> online
              </h1>
              <p className={page.lead}>
                <Suspense fallback={GENERAL}>
                  <PlanLine />
                </Suspense>
              </p>
            </div>
            <button
              type="button"
              className={`${page.button} ${styles.guideButton}`}
              aria-expanded={guideOpen}
              aria-controls="user-guide"
              onClick={() => (guideOpen ? closeGuide() : openGuide(null))}
            >
              <BookOpen size={20} aria-hidden="true" />
              {guideOpen ? "Close user guide" : "View user guide"}
            </button>
          </div>

          <Workspace onHelp={openGuide} />
        </section>
      </div>

      {/* outside the page area, so it is placed against the window in every browser */}
      <GuidePanel open={guideOpen} task={task} onTask={setTask} onClose={closeGuide} />
    </>
  );
}
