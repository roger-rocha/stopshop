import "server-only";

import { eq } from "drizzle-orm";
import { db, schema } from "@/db";

export const SITE_VISIBILITY_KEY = "sitePublished";

// Fresh read, used by the admin so it always shows the stored value.
export async function getSitePublished(): Promise<boolean> {
  const value = await readSitePublished();
  return value ?? false;
}

// The proxy runs before every page request, including CDN cache hits. Querying
// Turso (us-east) each time added a cross-continent round trip to every visit,
// so each warm instance remembers the answer briefly. Publishing or closing the
// site takes effect within PROXY_CACHE_TTL_MS.
const PROXY_CACHE_TTL_MS = 60_000;
let proxyCache: { value: boolean; expiresAt: number } | null = null;

export async function getSitePublishedForProxy(): Promise<boolean> {
  const now = Date.now();
  if (proxyCache && proxyCache.expiresAt > now) {
    return proxyCache.value;
  }

  const value = await readSitePublished();
  // Only "published" is cached: a closed site or a failed read is checked
  // again on the next request, so publishing takes effect right away.
  if (value === true) {
    proxyCache = { value, expiresAt: now + PROXY_CACHE_TTL_MS };
  } else {
    proxyCache = null;
  }
  return value ?? false;
}

async function readSitePublished(): Promise<boolean | null> {
  try {
    const [setting] = await db
      .select({ value: schema.settings.value })
      .from(schema.settings)
      .where(eq(schema.settings.key, SITE_VISIBILITY_KEY))
      .limit(1);

    return setting?.value === "true";
  } catch {
    // A missing or unavailable setting must never expose the unfinished site.
    console.error("Não foi possível consultar a disponibilidade do site.");
    return null;
  }
}
