/* The three pricing types. Pricing shows them; the online page names the one a visitor has chosen.
   When checkout is ready, `slug` tells it which plan was chosen: /gemla-design-prover/online?plan=report */
export const PLANS = [
  {
    slug: "report",
    name: "Pay per report",
    where: "On the website",
    text: "Use GEMLA Design-Prover on the website and pay for each report you download.",
    price: "$249",
    unit: "per report download",
  },
  {
    slug: "30-days",
    name: "30-day access",
    where: "On the website",
    text: "Use GEMLA Design-Prover on the website for 30 days, with unlimited report downloads.",
    price: "$999",
    unit: "for 30 days",
  },
  {
    slug: "enterprise",
    name: "Enterprise",
    where: "Desktop application",
    text: "A perpetual license with a one-time payment, including the desktop application download.",
    price: "Let’s talk",
    unit: "one-time payment",
  },
] as const;

export const ONLINE_PAGE = "/gemla-design-prover/online";
