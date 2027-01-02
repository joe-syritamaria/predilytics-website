/* The three pricing types. Pricing shows them, the savings estimate compares them,
   and the online page names the one a visitor has chosen: /gemla-tooling-prover/online?plan=report */
export const REPORT_PRICE = 79;
export const MONTH_PRICE = 999;

export const PLANS = [
  {
    slug: "report",
    name: "Pay per report",
    where: "On the website",
    text: "Check a customer part on the website and pay for each DFM report you download.",
    price: `$${REPORT_PRICE}`,
    unit: "per report download",
  },
  {
    slug: "30-days",
    name: "30-day access",
    where: "On the website",
    text: "Check every part of every RFQ for 30 days, with unlimited report downloads.",
    price: `$${MONTH_PRICE}`,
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

export const ONLINE_PAGE = "/gemla-tooling-prover/online";
