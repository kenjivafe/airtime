import type { AirtimeEvent } from "@/lib/airtime-types";
import type { TmdbMovieDetails, TmdbTvDetails } from "@/lib/tmdb-types";

function isoDateToInstant(date: string | undefined): string | null {
  if (!date) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  return `${date}T00:00:00.000Z`;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function tmdbEventId(type: "movie" | "tv", id: number): string {
  return `tmdb-${type}-${id}`;
}

export function airtimeEventFromTmdbMovie(movie: TmdbMovieDetails): AirtimeEvent | null {
  const releaseAt = isoDateToInstant(movie.release_date);
  if (!releaseAt) return null;

  return {
    id: tmdbEventId("movie", movie.id),
    type: "movie",
    title: movie.title,
    subtitle: "Release",
    releaseAt,
    sourceId: String(movie.id),
    sourceUrl: `https://www.themoviedb.org/movie/${movie.id}`
  };
}

export function airtimeEventFromTmdbTv(tv: TmdbTvDetails): AirtimeEvent | null {
  const next = tv.next_episode_to_air ?? null;

  if (next?.air_date) {
    const releaseAt = isoDateToInstant(next.air_date);
    if (!releaseAt) return null;

    const season = typeof next.season_number === "number" ? next.season_number : 0;
    const episode = typeof next.episode_number === "number" ? next.episode_number : 0;
    const subtitle = season > 0 && episode > 0 ? `S${pad2(season)}E${pad2(episode)}` : "Next episode";

    return {
      id: tmdbEventId("tv", tv.id),
      type: "episode",
      title: tv.name,
      subtitle,
      releaseAt,
      sourceId: String(tv.id),
      sourceUrl: `https://www.themoviedb.org/tv/${tv.id}`
    };
  }

  const fallback = isoDateToInstant(tv.first_air_date);
  if (!fallback) return null;

  return {
    id: tmdbEventId("tv", tv.id),
    type: "episode",
    title: tv.name,
    subtitle: "First air date",
    releaseAt: fallback,
    sourceId: String(tv.id),
    sourceUrl: `https://www.themoviedb.org/tv/${tv.id}`
  };
}

export function airtimeEventFromTmdbDetails(details: TmdbMovieDetails | TmdbTvDetails): AirtimeEvent | null {
  if ("title" in details) {
    return airtimeEventFromTmdbMovie(details);
  }
  return airtimeEventFromTmdbTv(details);
}
