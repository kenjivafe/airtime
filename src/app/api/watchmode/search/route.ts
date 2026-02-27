import { NextResponse } from "next/server";

import { watchmodeSearchByName } from "@/lib/watchmode-client";

export const dynamic = "force-dynamic";

type CacheEntry = {
  expiresAt: number;
  value: unknown;
};

const cache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 60_000;

function cacheGet(key: string) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

function cacheSet(key: string, value: unknown) {
  cache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

type RateLimitEntry = {
  tokens: number;
  lastRefillMs: number;
};

const rate = new Map<string, RateLimitEntry>();
const RATE_CAPACITY = 20;
const RATE_REFILL_PER_SEC = 5;

function rateLimitKey(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for") ?? "";
  const first = forwarded.split(",")[0]?.trim();
  return first || "local";
}

function rateAllow(key: string) {
  const now = Date.now();
  const cur = rate.get(key) ?? { tokens: RATE_CAPACITY, lastRefillMs: now };

  const elapsedSec = (now - cur.lastRefillMs) / 1000;
  const refill = elapsedSec * RATE_REFILL_PER_SEC;
  const tokens = Math.min(RATE_CAPACITY, cur.tokens + refill);

  if (tokens < 1) {
    rate.set(key, { tokens, lastRefillMs: now });
    return false;
  }

  rate.set(key, { tokens: tokens - 1, lastRefillMs: now });
  return true;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const query = url.searchParams.get("query") ?? "";
  const typesRaw = url.searchParams.get("types") ?? "movie,tv";

  if (!rateAllow(rateLimitKey(req))) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const key = `search:${typesRaw}:${query.trim().toLowerCase()}`;
  const cached = cacheGet(key);
  if (cached) return NextResponse.json(cached);

  try {
    const types = typesRaw
      .split(",")
      .map((s) => s.trim())
      .filter((t): t is "movie" | "tv" => t === "movie" || t === "tv");
    const data = await watchmodeSearchByName({ query, types });
    cacheSet(key, data);
    return NextResponse.json(data);
  } catch (e) {
    const status = typeof (e as any)?.status === "number" ? (e as any).status : 500;
    if (status === 401) {
      return NextResponse.json({ error: "not_configured" }, { status: 503 });
    }
    const message = e instanceof Error ? e.message : "watchmode_error";
    return NextResponse.json(
      { error: "watchmode_error", status, message },
      { status: status >= 400 ? status : 500 }
    );
  }
}
