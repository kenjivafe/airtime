export type WatchmodeTitleType =
  | "movie"
  | "tv_series"
  | "tv_miniseries"
  | "tv_special"
  | "short_film";

export type WatchmodeTitleSearchResult = {
  id: number;
  name: string;
  type: WatchmodeTitleType | "tv";
  year?: number;
  imdb_id?: string;
  tmdb_id?: number;
};

export type WatchmodeSearchResponse = {
  title_results: WatchmodeTitleSearchResult[];
  people_results?: unknown[];
};

export type WatchmodeTitleDetails = {
  id: number;
  title: string;
  type: WatchmodeTitleType;
  year?: number;
  release_date?: number | string;
  poster?: string;
  poster_url?: string;
  poster_large?: string;
  image_url?: string;
  imdb_id?: string;
  tmdb_id?: number;
};
