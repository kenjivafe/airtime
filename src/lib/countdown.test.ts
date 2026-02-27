import { describe, expect, it } from "vitest";

import { getCountdownParts } from "@/lib/countdown";

describe("getCountdownParts", () => {
  it("returns zeroed countdown when target is in the past", () => {
    const parts = getCountdownParts(1000, 2000);
    expect(parts.isPast).toBe(true);
    expect(parts.totalMs).toBe(0);
    expect(parts.days).toBe(0);
    expect(parts.hours).toBe(0);
    expect(parts.minutes).toBe(0);
    expect(parts.seconds).toBe(0);
  });

  it("splits time into d/h/m/s", () => {
    const now = 0;
    const target = (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000;
    const parts = getCountdownParts(target, now);
    expect(parts.isPast).toBe(false);
    expect(parts.days).toBe(2);
    expect(parts.hours).toBe(3);
    expect(parts.minutes).toBe(4);
    expect(parts.seconds).toBe(5);
  });
});
