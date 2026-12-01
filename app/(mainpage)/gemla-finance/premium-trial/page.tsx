import Link from "next/link";
import FinanceSignOutButton from "@/app/components/FinanceSignOutButton";
import { redirect } from "next/navigation";

import { getTrialAccess } from "@/lib/gemla-finance/trial-access";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function PremiumTrialPage() {
  const { userId, hasAccess, expiry } =
    await getTrialAccess();

  if (!userId) {
    redirect(
      "/sign-in?redirect_url=%2Fgemla-finance%2Fpremium-trial"
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/gemla-finance"
          className="text-sm font-medium opacity-75 hover:opacity-100"
        >
          ← GEMLA Finance
        </Link>

        <FinanceSignOutButton />
      </div>

      {hasAccess && expiry !== null ? (
        <>
          <div className="mb-6 rounded-2xl border border-current/15 p-6">

            <p className="mb-2 text-xs font-semibold tracking-wide text-green-500">
              PREMIUM ACCESS ACTIVE
            </p>

            <h1 className="text-3xl font-bold">
              GEMLA Finance Premium
            </h1>

            <p className="mt-2 text-sm opacity-75">
              Explore expanded forecasts across 40 market tickers.
            </p>

            <p className="mt-3 text-xs opacity-60">
              Complimentary access expires:{" "}
              {new Date(expiry).toLocaleString("en-US", {
                timeZone: "America/Los_Angeles",
                dateStyle: "long",
                timeStyle: "short",
              })}{" "}
              Pacific time
            </p>

          </div>

          <iframe
            src="/api/gemla/finance/trial-dashboard"
            title="GEMLA Finance Premium Forecasts"
            sandbox="allow-scripts"
            referrerPolicy="no-referrer"
            className="block w-full rounded-2xl border border-current/15"
            style={{
              height: "85vh",
              minHeight: "650px",
            }}
          />
        </>
      ) : (
        <div className="rounded-2xl border border-current/15 p-10 text-center">

          <h1 className="text-3xl font-semibold">
            Premium access unavailable
          </h1>

          <p className="mt-4 opacity-75">
            Your account does not have active GEMLA Finance
            premium access, or your complimentary access
            period has expired.
          </p>

          <Link
            href="/gemla-finance/pricing"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
          >
            Return to pricing
          </Link>

        </div>
      )}
    </main>
  );
}