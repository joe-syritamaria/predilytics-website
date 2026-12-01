import "server-only";

import { auth, currentUser } from "@clerk/nextjs/server";

export async function getTrialAccess() {
  const { userId } = await auth();

  if (!userId) {
    return {
      userId: null,
      hasAccess: false,
      expiry: null,
    };
  }

  const user = await currentUser();

  const trial = user?.privateMetadata?.gemlaFinanceTrial as
    | {
        enabled?: boolean;
        expiresAt?: string;
      }
    | undefined;

  const expiry =
    typeof trial?.expiresAt === "string"
      ? Date.parse(trial.expiresAt)
      : NaN;

  const hasAccess =
    trial?.enabled === true &&
    Number.isFinite(expiry) &&
    expiry > Date.now();

  return {
    userId,
    hasAccess,
    expiry: Number.isFinite(expiry) ? expiry : null,
  };
}