import type { AirtimeEvent } from "@/lib/airtime-types";

const STORAGE_KEY = "airtime-events-v1";

export function loadLocalEvents(): AirtimeEvent[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((e): e is AirtimeEvent => typeof e === "object" && e !== null)
      .map((e) => e as AirtimeEvent);
  } catch {
    return [];
  }
}

export function saveLocalEvent(event: AirtimeEvent): AirtimeEvent[] {
  if (typeof window === "undefined") return [];

  const existing = loadLocalEvents();
  const next = [event, ...existing.filter((e) => e.id !== event.id)];

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function removeLocalEvent(id: string): AirtimeEvent[] {
  if (typeof window === "undefined") return [];

  const existing = loadLocalEvents();
  const next = existing.filter((e) => e.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
