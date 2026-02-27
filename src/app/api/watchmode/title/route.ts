import { NextResponse } from "next/server";

import { watchmodeGetTitleDetails } from "@/lib/watchmode-client";

export const dynamic = "force-dynamic";

type CacheEntry = {
  expiresAt: number;
  value: unknown;
};

const cache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 5 * 60_000;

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

export async function GET(req: Request) {
  const url = new URL(req.url);
  const idRaw = url.searchParams.get("id") ?? "";
  const id = Number(idRaw);

  if (!Number.isFinite(id) || id <= 0) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const key = `title:${id}`;
  const cached = cacheGet(key);
  if (cached) return NextResponse.json(cached);

  try {
    const data = await watchmodeGetTitleDetails({ id });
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
