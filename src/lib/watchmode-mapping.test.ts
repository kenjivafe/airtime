import { describe, expect, it } from "vitest";

import { airtimeEventFromWatchmodeTitle } from "@/lib/watchmode-mapping";

describe("watchmode-mapping", () => {
  it("maps numeric YYYYMMDD release_date to midnight UTC instant", () => {
    const e = airtimeEventFromWatchmodeTitle({
      id: 123,
      title: "Movie",
      type: "movie",
      poster_url: "https://example.com/poster.jpg",
      release_date: 20260102
    });

    expect(e?.releaseAt).toBe("2026-01-02T00:00:00.000Z");
    expect(e?.id).toBe("wm-123");
    expect(e?.sourceProvider).toBe("watchmode");
    expect(e?.posterUrl).toBe("https://example.com/poster.jpg");
  });
});
