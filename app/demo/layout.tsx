import MarketingHeader from "../components/MarketingHeader";

/* Puts the site header above the demo. The demo page keeps its own sign-in check,
   server calls and look. Its theme switch is hidden, since the header has one. */
export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MarketingHeader />
      <div className="[&_button[aria-label='Toggle_theme']]:hidden">{children}</div>
    </>
  );
}
