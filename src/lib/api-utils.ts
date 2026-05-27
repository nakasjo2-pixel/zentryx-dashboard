import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "./rate-limit";

/**
 * Extract client IP from request headers.
 */
function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

/**
 * Apply rate limiting to an API route.
 * Returns null if the request is allowed, or a 429 NextResponse if rate limited.
 *
 * @param req - The incoming request
 * @param limit - Max requests per minute (default: 30)
 * @param windowMs - Window in ms (default: 60000)
 */
export function withRateLimit(
  req: NextRequest,
  limit: number = 30,
  windowMs: number = 60_000
): NextResponse | null {
  const ip = getClientIp(req);
  const route = req.nextUrl.pathname;
  const identifier = `${ip}:${route}`;

  const { success, remaining } = rateLimit(identifier, limit, windowMs);

  if (!success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          "X-RateLimit-Remaining": "0",
          "Retry-After": String(Math.ceil(windowMs / 1000)),
        },
      }
    );
  }

  // If allowed, return null (caller continues processing)
  // The caller can optionally add the header to their response
  return null;
}

/**
 * Helper to add rate limit headers to a successful response.
 */
export function addRateLimitHeaders(
  response: NextResponse,
  remaining: number
): NextResponse {
  response.headers.set("X-RateLimit-Remaining", String(remaining));
  return response;
}
