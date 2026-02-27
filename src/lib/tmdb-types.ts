export type TmdbMediaType = "movie" | "tv";

export type TmdbSearchResult = {
  id: number;
  media_type?: "movie" | "tv" | "person";
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  overview?: string;
  poster_path?: string | null;
};

export type TmdbSearchResponse = {
  page: number;
  results: TmdbSearchResult[];
  total_pages: number;
  total_results: number;
};

export type TmdbEpisode = {
  air_date?: string;
  episode_number?: number;
  season_number?: number;
  name?: string;
};

export type TmdbMovieDetails = {
  id: number;
  title: string;
  release_date?: string;
  overview?: string;
};

export type TmdbTvDetails = {
  id: number;
  name: string;
  first_air_date?: string;
  overview?: string;
  next_episode_to_air?: TmdbEpisode | null;
};
