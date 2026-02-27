import type { WatchmodeSearchResponse, WatchmodeTitleDetails } from "@/lib/watchmode-types";

export async function searchWatchmodeFromClient(params: {
  query: string;
  types?: Array<"movie" | "tv">;
}): Promise<WatchmodeSearchResponse> {
  const url = new URL("/api/watchmode/search", window.location.origin);
  url.searchParams.set("query", params.query);
  if (params.types?.length) url.searchParams.set("types", params.types.join(","));

  const res = await fetch(url.toString());
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const err = new Error("Watchmode search failed");
    (err as any).status = res.status;
    (err as any).body = body;
    throw err;
  }

  return (await res.json()) as WatchmodeSearchResponse;
}

export async function getWatchmodeTitleDetailsFromClient(params: {
  id: number;
}): Promise<WatchmodeTitleDetails> {
  const url = new URL("/api/watchmode/title", window.location.origin);
  url.searchParams.set("id", String(params.id));

  const res = await fetch(url.toString());
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const err = new Error("Watchmode title failed");
    (err as any).status = res.status;
    (err as any).body = body;
    throw err;
  }

  return (await res.json()) as WatchmodeTitleDetails;
}
