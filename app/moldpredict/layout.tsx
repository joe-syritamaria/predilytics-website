import MarketingFooter from "../components/MarketingFooter";
import MarketingHeader from "../components/MarketingHeader";
import { inter } from "../fonts/inter";

export default function MoldPredictLayout({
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
