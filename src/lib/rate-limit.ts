const rateMap = new Map<string, { count: number; expiresAt: number }>();

// Clean up expired entries every 60 seconds
let lastCleanup = Date.now();
const CLEANUP_INTERVAL = 60_000;

function cleanup() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) return;
  lastCleanup = now;

  for (const [key, value] of rateMap.entries()) {
    if (value.expiresAt < now) {
      rateMap.delete(key);
    }
  }
}

/**
 * Simple in-memory rate limiter.
 * @param identifier - Unique key (e.g. IP + route)
 * @param limit - Max requests allowed in the window
 * @param windowMs - Window duration in milliseconds
 */
export function rateLimit(
  identifier: string,
  limit: number = 30,
  windowMs: number = 60_000
): { success: boolean; remaining: number } {
  cleanup();

  const now = Date.now();
  const entry = rateMap.get(identifier);

  if (!entry || entry.expiresAt < now) {
    // First request or window expired - reset
    rateMap.set(identifier, { count: 1, expiresAt: now + windowMs });
    return { success: true, remaining: limit - 1 };
  }

  if (entry.count >= limit) {
    return { success: false, remaining: 0 };
  }

  entry.count += 1;
  return { success: true, remaining: limit - entry.count };
}
