import type { AirtimeEvent } from "@/lib/airtime-types";

export const airtimeEventsSeed: AirtimeEvent[] = [];

export function getAirtimeEvents(): AirtimeEvent[] {
  return airtimeEventsSeed;
}

export function getAirtimeEventById(id: string): AirtimeEvent | undefined {
  return airtimeEventsSeed.find((e) => e.id === id);
}
