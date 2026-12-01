import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware(async (auth, req) => {
  if (
    req.nextUrl.pathname === "/gemla-finance/premium-trial"
  ) {
    // The trial page performs its own authentication
    // and premium access verification.
    return;
  }

  await auth.protect();
});

export const config = {
  matcher: [
    "/api/stripe(.*)",
    "/api/stripeCheckout(.*)",
    "/api/me(.*)",
    "/api/orgs(.*)",
    "/api/gemla(.*)",
    "/gemla-zeta/checkout(.*)",
    "/gemla-zeta/dashboard(.*)",
    "/billing(.*)",
    "/enterprise(.*)",
    "/gemla-finance/premium-trial",
  ],
};