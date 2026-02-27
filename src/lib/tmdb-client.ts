import "server-only";

import type {
  TmdbMediaType,
  TmdbMovieDetails,
  TmdbSearchResponse,
  TmdbTvDetails
} from "@/lib/tmdb-types";

const DEFAULT_BASE_URL = "https://api.themoviedb.org/3";

function getTmdbConfig() {
  const apiKey = process.env.TMDB_API_KEY;
  const baseUrl = process.env.TMDB_BASE_URL ?? DEFAULT_BASE_URL;

  return { apiKey, baseUrl };
}

export function isTmdbConfigured(): boolean {
  return Boolean(process.env.TMDB_API_KEY);
}

async function tmdbFetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const { apiKey, baseUrl } = getTmdbConfig();

  if (!apiKey) {
    throw new Error("TMDB API key is not configured");
  }

  const url = new URL(path, baseUrl);
  url.searchParams.set("api_key", apiKey);

  const res = await fetch(url.toString(), {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
      accept: "application/json"
    },
    cache: "no-store"
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const message = text ? `TMDB error ${res.status}: ${text}` : `TMDB error ${res.status}`;
    const err = new Error(message);
    (err as any).status = res.status;
    throw err;
  }

  return (await res.json()) as T;
}

export async function tmdbSearch(params: {
  query: string;
  type?: "multi" | TmdbMediaType;
}): Promise<TmdbSearchResponse> {
  const type = params.type ?? "multi";
  const q = params.query.trim();

  if (!q) {
    return { page: 1, results: [], total_pages: 1, total_results: 0 };
  }

  if (type === "multi") {
    return tmdbFetchJson<TmdbSearchResponse>(
      `/search/multi?query=${encodeURIComponent(q)}&include_adult=false&language=en-US&page=1`
    );
  }

  return tmdbFetchJson<TmdbSearchResponse>(
    `/search/${type}?query=${encodeURIComponent(q)}&include_adult=false&language=en-US&page=1`
  );
}

export async function tmdbGetDetails(params: {
  type: TmdbMediaType;
  id: number;
}): Promise<TmdbMovieDetails | TmdbTvDetails> {
  const { type, id } = params;
  if (type === "movie") {
    return tmdbFetchJson<TmdbMovieDetails>(`/movie/${id}?language=en-US`);
  }
  return tmdbFetchJson<TmdbTvDetails>(`/tv/${id}?language=en-US`);
}
