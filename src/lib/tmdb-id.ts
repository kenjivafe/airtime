import type { TmdbMediaType } from "@/lib/tmdb-types";

export function parseTmdbEventId(id: string): { type: TmdbMediaType; id: number } | null {
  const m = /^tmdb-(movie|tv)-(\d+)$/.exec(id);
  if (!m) return null;
  const type = m[1] as TmdbMediaType;
  const num = Number(m[2]);
  if (!Number.isFinite(num) || num <= 0) return null;
  return { type, id: num };
}
