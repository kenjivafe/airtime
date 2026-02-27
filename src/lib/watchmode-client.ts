import "server-only";

import type {
  WatchmodeSearchResponse,
  WatchmodeTitleDetails,
  WatchmodeTitleType
} from "@/lib/watchmode-types";

const DEFAULT_BASE_URL = "https://api.watchmode.com/v1/";

function getWatchmodeConfig() {
  const apiKey = process.env.WATCHMODE_API_KEY;
  const baseUrl = process.env.WATCHMODE_BASE_URL ?? DEFAULT_BASE_URL;
  return { apiKey, baseUrl };
}

export function isWatchmodeConfigured(): boolean {
  return Boolean(process.env.WATCHMODE_API_KEY);
}

async function watchmodeFetchJson<T>(path: string): Promise<T> {
  const { apiKey, baseUrl } = getWatchmodeConfig();

  if (!apiKey) {
    const err = new Error("Watchmode API key is not configured");
    (err as any).status = 401;
    throw err;
  }

  const normalizedBaseUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const normalizedPath = path.replace(/^\//, "");
  const url = new URL(normalizedPath, normalizedBaseUrl);
  url.searchParams.set("apiKey", apiKey);

  let res: Response;
  try {
    res = await fetch(url.toString(), {
      headers: { accept: "application/json" },
      cache: "no-store"
    });
  } catch (cause) {
    const err = new Error("Watchmode request failed");
    (err as any).status = 502;
    (err as any).cause = cause;
    throw err;
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const message = text
      ? `Watchmode error ${res.status}: ${text}`
      : `Watchmode error ${res.status}`;
    const err = new Error(message);
    (err as any).status = res.status;
    throw err;
  }

  return (await res.json()) as T;
}

export async function watchmodeSearchByName(params: {
  query: string;
  types?: Array<"movie" | "tv">;
}): Promise<WatchmodeSearchResponse> {
  const q = params.query.trim();
  if (!q) return { title_results: [] };

  const types = params.types?.join(",") ?? "movie,tv";

  return watchmodeFetchJson<WatchmodeSearchResponse>(
    `search/?search_field=name&search_value=${encodeURIComponent(q)}&types=${encodeURIComponent(types)}`
  );
}

export async function watchmodeGetTitleDetails(params: {
  id: number;
}): Promise<WatchmodeTitleDetails> {
  return watchmodeFetchJson<WatchmodeTitleDetails>(`title/${params.id}/details/`);
}

export function isWatchmodeMovieType(type: WatchmodeTitleType): boolean {
  return type === "movie" || type === "short_film";
}
