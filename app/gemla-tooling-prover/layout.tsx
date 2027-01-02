import type { Metadata } from "next";
import MarketingFooter from "../components/MarketingFooter";
import MarketingHeader from "../components/MarketingHeader";
import { inter } from "../fonts/inter";

export const metadata: Metadata = {
  title: "GEMLA Tooling Prover | Predilytics",
  description:
    "Upload a customer's 3D part and get the feasibility review, mold flow analysis and DFM report in one step, before the tooling quote.",
};

export default function ToolingProverLayout({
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
