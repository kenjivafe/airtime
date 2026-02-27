import type { TmdbMediaType, TmdbSearchResponse } from "@/lib/tmdb-types";

export async function searchTmdbFromClient(params: {
  query: string;
  type?: "multi" | TmdbMediaType;
}): Promise<TmdbSearchResponse> {
  const url = new URL("/api/tmdb/search", window.location.origin);
  url.searchParams.set("query", params.query);
  url.searchParams.set("type", params.type ?? "multi");

  const res = await fetch(url.toString());
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const err = new Error("TMDB search failed");
    (err as any).status = res.status;
    (err as any).body = body;
    throw err;
  }

  return (await res.json()) as TmdbSearchResponse;
}

export async function getTmdbDetailsFromClient(params: {
  type: TmdbMediaType;
  id: number;
}): Promise<unknown> {
  const url = new URL("/api/tmdb/details", window.location.origin);
  url.searchParams.set("type", params.type);
  url.searchParams.set("id", String(params.id));

  const res = await fetch(url.toString());
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const err = new Error("TMDB details failed");
    (err as any).status = res.status;
    (err as any).body = body;
    throw err;
  }

  return (await res.json()) as unknown;
}
