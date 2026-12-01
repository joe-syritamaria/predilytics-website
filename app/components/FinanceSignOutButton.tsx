"use client";

import { useClerk } from "@clerk/nextjs";

export default function FinanceSignOutButton() {
  const { signOut } = useClerk();

  return (
    <button
      type="button"
      onClick={() =>
        signOut({
          redirectUrl: "/gemla-finance/pricing",
        })
      }
      className="rounded-xl border border-current/20 px-5 py-2 text-sm font-semibold transition hover:bg-blue-500/10"
    >
      Sign out
    </button>
  );
}