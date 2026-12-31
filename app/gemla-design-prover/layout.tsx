import type { Metadata } from "next";
import MarketingFooter from "../components/MarketingFooter";
import MarketingHeader from "../components/MarketingHeader";
import { inter } from "../fonts/inter";

export const metadata: Metadata = {
  title: "GEMLA Design-Prover | Predilytics",
  description:
    "GEMLA Design-Prover preserves design evidence, identifies affected tooling, and reverifies only what needs to change.",
};

export default function DesignProverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${inter.variable} ${inter.className} flex min-h-screen flex-col bg-[rgb(var(--background))] text-[rgb(var(--foreground))]`}
    >
      <MarketingHeader />
      <main className="flex-1">{children}</main>
      <MarketingFooter />
    </div>
  );
}
