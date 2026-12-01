import { get } from "@vercel/blob";

import { getTrialAccess } from "@/lib/gemla-finance/trial-access";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const securityHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": [
    "default-src 'none'",
    "script-src 'unsafe-inline'",
    "style-src 'unsafe-inline'",
    "img-src data:",
    "frame-ancestors 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "sandbox allow-scripts",
  ].join("; "),
};

export async function GET() {
  try {
    const { userId, hasAccess } = await getTrialAccess();

    if (!userId) {
      return new Response("Authentication required.", {
        status: 401,
        headers: securityHeaders,
      });
    }

    if (!hasAccess) {
      return new Response(
        "Your GEMLA Finance premium access is unavailable or has expired.",
        {
          status: 403,
          headers: securityHeaders,
        }
      );
    }

    const result = await get("premium.html", {
      access: "private",
      useCache: false,
    });

    if (!result || result.statusCode !== 200 || !result.stream) {
      return new Response(
        "Premium forecasts are temporarily unavailable.",
        {
          status: 503,
          headers: securityHeaders,
        }
      );
    }

    return new Response(result.stream, {
      status: 200,
      headers: {
        ...securityHeaders,
        "Content-Type": "text/html; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("Premium trial dashboard error:", error);

    return new Response(
      "Unable to load the premium dashboard.",
      {
        status: 500,
        headers: securityHeaders,
      }
    );
  }
}