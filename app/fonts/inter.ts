import localFont from "next/font/local";

/* Inter, the typeface of the site design. The file is kept in the repository,
   so a build makes no outside request for it. */
export const inter = localFont({
  src: "./inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});
