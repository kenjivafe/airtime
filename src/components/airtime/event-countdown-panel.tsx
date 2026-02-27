"use client";

import { useEffect, useState } from "react";

import type { AirtimeEvent } from "@/lib/airtime-types";
import { formatExactLocal, getCountdownParts } from "@/lib/countdown";
import { useNowMs } from "@/lib/use-now";

function unitLabel(n: number, singular: string, plural: string) {
  return n === 1 ? singular : plural;
}

export function EventCountdownPanel({ event }: { event: AirtimeEvent }) {
  const nowMs = useNowMs();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const targetMs = Date.parse(event.releaseAt);
  const parts = mounted ? getCountdownParts(targetMs, nowMs) : null;

  return (
    <div className="rounded-4xl border border-white/10 bg-white/[0.04] p-5 shadow-lift backdrop-blur-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs text-white/55">Exact time</div>
          <div className="mt-1 text-sm text-white/80">{formatExactLocal(event.releaseAt)}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-white/55">Status</div>
          <div className="mt-1 text-sm text-white/85">
            {parts ? (parts.isPast ? "Released" : "Upcoming") : "—"}
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-4 gap-2">
        <Metric value={parts ? String(parts.days) : "—"} label={parts ? unitLabel(parts.days, "day", "days") : "days"} />
        <Metric value={parts ? String(parts.hours).padStart(2, "0") : "—"} label="hours" />
        <Metric value={parts ? String(parts.minutes).padStart(2, "0") : "—"} label="mins" />
        <Metric value={parts ? String(parts.seconds).padStart(2, "0") : "—"} label="secs" />
      </div>

      <div className="mt-4 rounded-3xl border border-white/10 bg-black/25 px-4 py-3">
        <div className="text-[12px] text-white/55">Precision</div>
        <div className="mt-1 text-sm text-white/80">
          {parts
            ? parts.isPast
              ? "This moment has passed."
              : "Countdown is calculated from a canonical instant; tab throttling is corrected on visibility."
            : "Loading live countdown…"}
        </div>
      </div>
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-black/25 px-3 py-3 text-center">
      <div className="text-[22px] font-semibold tracking-[-0.02em]">{value}</div>
      <div className="mt-0.5 text-[11px] text-white/55">{label}</div>
    </div>
  );
}
