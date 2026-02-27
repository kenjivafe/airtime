export type AirtimeEventType = "movie" | "episode";

export type AirtimeEventSourceProvider = "watchmode";

export type AirtimeEvent = {
  id: string;
  type: AirtimeEventType;
  title: string;
  subtitle?: string;
  posterUrl?: string;
  releaseAt: string;
  sourceTimeZone?: string;
  sourceProvider?: AirtimeEventSourceProvider;
  sourceId?: string;
  sourceUrl?: string;
};
