/* Everything the header links to. To give a new product its own second row,
   add it to PRODUCTS; the header picks the row from the page address. */

export type NavLink = {
  label: string;
  href: string;
  icon?: string;
};

export type ProductTab = NavLink & {
  /* false for pages behind a sign-in or a server check, so they load only when chosen */
  prefetch?: false;
  /* a heading inside an embedded page, which a plain #anchor cannot reach */
  inFrame?: { frame: string; heading: string };
};

export type Product = {
  name: string;
  icon: string;
  pages: string[];
  tabs: ProductTab[];
};

const MOLDPREDICT_ICON = "/logos/MoldPredict Logo.jpeg";
const FINANCE_ICON = "/logos/GEMLA Finance.png";
const DESIGN_PROVER_ICON = "/logos/GEMLA Design-Prover.png";
const TOOLING_PROVER_ICON = "/logos/GEMLA Tooling Prover.png";

export const MENUS: { name: string; links: NavLink[] }[] = [
  {
    name: "Products",
    links: [
      { label: "MoldPredict", href: "/moldpredict", icon: MOLDPREDICT_ICON },
      { label: "GEMLA Finance", href: "/gemla-finance", icon: FINANCE_ICON },
      { label: "GEMLA Design-Prover", href: "/gemla-design-prover", icon: DESIGN_PROVER_ICON },
      { label: "GEMLA Tooling Prover", href: "/gemla-tooling-prover", icon: TOOLING_PROVER_ICON },
    ],
  },
  {
    name: "Research",
    links: [
      { label: "View all research", href: "/research" },
      { label: "GEMLA-Zeta", href: "/research/gemla-zeta" },
      { label: "Responsible superintelligence", href: "/research/responsible-superintelligence" },
      { label: "Navier–Stokes", href: "/research/navier-stokes" },
    ],
  },
  {
    name: "Resources",
    links: [
      { label: "Support", href: "/moldpredict/ticket" },
      { label: "Tutorials", href: "/tutorials" },
      { label: "White papers", href: "/whitepapers" },
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    name: "MoldPredict™",
    icon: MOLDPREDICT_ICON,
    pages: ["/moldpredict", "/demo"],
    tabs: [
      { label: "Overview", href: "/moldpredict" },
      { label: "Demo", href: "/demo", prefetch: false },
      { label: "Mold registry", href: "/moldpredict/registry" },
      { label: "Downloads", href: "/moldpredict/downloads" },
      { label: "Support", href: "/moldpredict/ticket" },
      { label: "Pricing", href: "/moldpredict#pricing" },
    ],
  },
  {
    name: "GEMLA Finance",
    icon: FINANCE_ICON,
    pages: ["/gemla-finance"],
    tabs: [
      { label: "Overview", href: "/gemla-finance" },
      { label: "Live charts", href: "/gemla-finance#dashboard" },
      {
        label: "Track record",
        href: "/gemla-finance#track-record",
        inFrame: { frame: "gemla-finance-dashboard", heading: "h-audit" },
      },
      { label: "Pricing", href: "/gemla-finance/pricing" },
    ],
  },
  {
    name: "GEMLA Design-Prover",
    icon: DESIGN_PROVER_ICON,
    pages: ["/gemla-design-prover"],
    tabs: [
      { label: "Overview", href: "/gemla-design-prover" },
      { label: "Online app", href: "/gemla-design-prover/online" },
      { label: "Downloads", href: "/gemla-design-prover/downloads" },
      { label: "Pricing", href: "/gemla-design-prover#pricing" },
    ],
  },
  {
    name: "GEMLA Tooling Prover",
    icon: TOOLING_PROVER_ICON,
    pages: ["/gemla-tooling-prover"],
    tabs: [
      { label: "Overview", href: "/gemla-tooling-prover" },
      { label: "Online app", href: "/gemla-tooling-prover/online" },
      { label: "Pricing", href: "/gemla-tooling-prover#pricing" },
    ],
  },
];
