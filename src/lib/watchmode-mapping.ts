
import type { AirtimeEvent } from "@/lib/airtime-types";
import type { WatchmodeTitleDetails, WatchmodeTitleType } from "@/lib/watchmode-types";
import { watchmodeEventId } from "@/lib/watchmode-id";

function isMovieType(type: WatchmodeTitleType): boolean {
  return type === "movie" || type === "short_film";
}

function parseReleaseDateToInstant(value: number | string | undefined): string | null {
  if (value === undefined) return null;

  if (typeof value === "number") {
    const s = String(value);
    if (!/^\d{8}$/.test(s)) return null;
    const yyyy = s.slice(0, 4);
    const mm = s.slice(4, 6);
    const dd = s.slice(6, 8);
    return `${yyyy}-${mm}-${dd}T00:00:00.000Z`;
  }

  if (typeof value === "string") {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return `${value}T00:00:00.000Z`;
    if (/^\d{8}$/.test(value)) {
      const yyyy = value.slice(0, 4);
      const mm = value.slice(4, 6);
      const dd = value.slice(6, 8);
      return `${yyyy}-${mm}-${dd}T00:00:00.000Z`;
    }
  }

  return null;
}

function firstStringUrl(...candidates: Array<unknown>): string | undefined {
  for (const c of candidates) {
    if (typeof c !== "string") continue;
    const s = c.trim();
    if (!s) continue;
    if (/^https?:\/\//i.test(s)) return s;
  }
  return undefined;
}

export function airtimeEventFromWatchmodeTitle(details: WatchmodeTitleDetails): AirtimeEvent | null {
  const releaseAt = parseReleaseDateToInstant(details.release_date);
  if (!releaseAt) return null;

  const movie = isMovieType(details.type);
  const posterUrl = firstStringUrl(details.poster_url, details.poster_large, details.poster, details.image_url);

  return {
    id: watchmodeEventId(details.id),
    type: movie ? "movie" : "episode",
    title: details.title,
    subtitle: movie ? "Release" : "Air date",
    posterUrl,
    releaseAt,
    sourceProvider: "watchmode",
    sourceId: String(details.id),
    sourceUrl: `https://www.watchmode.com/title/${details.id}`
  };
}
