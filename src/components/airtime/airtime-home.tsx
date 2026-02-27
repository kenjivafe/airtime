"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ChangeEvent } from "react";

import { getAirtimeEvents } from "@/lib/airtime-events";
import type { AirtimeEvent, AirtimeEventType } from "@/lib/airtime-types";
import { getCountdownParts } from "@/lib/countdown";
import { loadLocalEvents, removeLocalEvent, saveLocalEvent } from "@/lib/local-events";
import { WATCHMODE_ATTRIBUTION_TEXT, WATCHMODE_ATTRIBUTION_URL } from "@/lib/watchmode-attribution";
import {
  getWatchmodeTitleDetailsFromClient,
  searchWatchmodeFromClient
} from "@/lib/watchmode-client.browser";
import type { WatchmodeTitleSearchResult } from "@/lib/watchmode-types";
import { airtimeEventFromWatchmodeTitle } from "@/lib/watchmode-mapping";
import { useNowMs } from "@/lib/use-now";

function classNames(...xs: Array<string | false | undefined | null>) {
  return xs.filter(Boolean).join(" ");
}

type StatusFilter = "upcoming" | "released" | "all";

type DerivedEvent = {
  event: AirtimeEvent;
  targetMs: number;
  parts: ReturnType<typeof getCountdownParts>;
};

export function AirtimeHome() {
  const nowMs = useNowMs();
  const [query, setQuery] = useState("");
  const [type, setType] = useState<AirtimeEventType | "all">("all");
  const [status, setStatus] = useState<StatusFilter>("all");

  const [events, setEvents] = useState<AirtimeEvent[]>(() => getAirtimeEvents());
  const [wmQuery, setWmQuery] = useState("");
  const [wmResults, setWmResults] = useState<WatchmodeTitleSearchResult[]>([]);
  const [wmBusy, setWmBusy] = useState(false);
  const [wmError, setWmError] = useState<string | null>(null);

  useEffect(() => {
    const seeded = getAirtimeEvents();
    const locals = loadLocalEvents();

    const mergedInitial = [...locals, ...seeded.filter((e) => !locals.some((l) => l.id === e.id))];
    setEvents(mergedInitial);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return events
      .map<DerivedEvent>((e) => ({
        event: e,
        targetMs: Date.parse(e.releaseAt),
        parts: getCountdownParts(Date.parse(e.releaseAt), nowMs)
      }))
      .filter(({ event, parts }: DerivedEvent) => {
        if (type !== "all" && event.type !== type) return false;
        if (status === "upcoming" && parts.isPast) return false;
        if (status === "released" && !parts.isPast) return false;
        if (!q) return true;
        const hay = `${event.title} ${event.subtitle ?? ""}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a: DerivedEvent, b: DerivedEvent) => a.targetMs - b.targetMs);
  }, [events, nowMs, query, status, type]);

  return (
    <main className="min-h-screen">
      <div className="mx-auto w-full max-w-[560px] px-4 pb-20 pt-8">
        <header className="relative">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1
                className="text-[42px] leading-[0.95] tracking-[-0.02em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Airtime
              </h1>
              <p
                className="mt-2 text-sm text-white/65"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Release moments. Counted down.
              </p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                local time
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-4xl border border-white/10 bg-white/[0.04] p-3 shadow-soft backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <input
                  value={query}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
                  placeholder="Search titles"
                  className="h-11 w-full rounded-3xl border border-white/10 bg-black/30 px-4 text-sm text-white/90 placeholder:text-white/40 outline-none transition focus:border-white/20 focus:bg-black/35"
                  aria-label="Search"
                />
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-white/35">
                  ⌘K
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <Segmented
                value={status}
                onChange={setStatus}
                items={[
                  { value: "upcoming", label: "Upcoming" },
                  { value: "released", label: "Released" },
                  { value: "all", label: "All" }
                ]}
              />
              <Segmented
                value={type}
                onChange={setType}
                items={[
                  { value: "all", label: "All" },
                  { value: "movie", label: "Movies" },
                  { value: "episode", label: "Episodes" }
                ]}
              />
            </div>
          </div>

          <div className="mt-4 rounded-4xl border border-white/10 bg-white/[0.03] p-4 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs text-white/55">Add from Watchmode</div>
                <div className="mt-1 text-sm text-white/80">
                  Search a movie or series and save it to your device.
                </div>
              </div>
              <a
                href={WATCHMODE_ATTRIBUTION_URL}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-white/55 hover:border-white/20"
              >
                Watchmode
              </a>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <input
                value={wmQuery}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setWmQuery(e.target.value)}
                placeholder="Search Watchmode"
                className="h-11 flex-1 rounded-3xl border border-white/10 bg-black/30 px-4 text-sm text-white/90 placeholder:text-white/40 outline-none transition focus:border-white/20 focus:bg-black/35"
                aria-label="Search Watchmode"
              />
              <button
                type="button"
                onClick={async () => {
                  setWmBusy(true);
                  setWmError(null);
                  try {
                    const res = await searchWatchmodeFromClient({ query: wmQuery, types: ["movie", "tv"] });
                    setWmResults(res.title_results ?? []);
                  } catch (err) {
                    const statusCode = (err as any)?.status as number | undefined;
                    const body = (err as any)?.body as any;
                    if (statusCode === 429) setWmError("Rate limited. Try again in a moment.");
                    else if (statusCode === 503 && body?.error === "not_configured")
                      setWmError("Watchmode is not configured on the server. Add WATCHMODE_API_KEY in .env.local.");
                    else setWmError("Watchmode search failed.");
                  } finally {
                    setWmBusy(false);
                  }
                }}
                className="h-11 rounded-3xl border border-white/10 bg-white/[0.06] px-4 text-sm text-white/85 transition hover:border-white/20 hover:bg-white/[0.09] disabled:opacity-50"
                disabled={wmBusy || !wmQuery.trim()}
              >
                {wmBusy ? "Searching…" : "Search"}
              </button>
            </div>

            {wmError ? <div className="mt-3 text-xs text-white/60">{wmError}</div> : null}

            {wmResults.length > 0 ? (
              <div className="mt-3 space-y-2">
                {wmResults.slice(0, 8).map((r) => (
                  <div
                    key={String(r.id)}
                    className="flex items-center justify-between gap-3 rounded-3xl border border-white/10 bg-black/20 px-3 py-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-white/55">
                          {r.type}
                        </span>
                        {typeof r.year === "number" ? (
                          <span className="text-[11px] text-white/35">{r.year}</span>
                        ) : null}
                      </div>
                      <div className="mt-1 truncate text-sm text-white/85">{r.name}</div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          setWmBusy(true);
                          setWmError(null);
                          const details = await getWatchmodeTitleDetailsFromClient({ id: r.id });
                          const event = airtimeEventFromWatchmodeTitle(details);
                          if (!event) {
                            setWmError("No usable date found for this title.");
                            return;
                          }
                          const next = saveLocalEvent(event);
                          const seeded = getAirtimeEvents();
                          const merged = [...next, ...seeded.filter((e) => !next.some((l) => l.id === e.id))];
                          setEvents(merged);
                        } catch (err) {
                          const statusCode = (err as any)?.status as number | undefined;
                          const body = (err as any)?.body as any;
                          if (statusCode === 429) setWmError("Rate limited. Try again in a moment.");
                          else if (statusCode === 503 && body?.error === "not_configured")
                            setWmError("Watchmode is not configured on the server. Add WATCHMODE_API_KEY in .env.local.");
                          else setWmError("Failed to add title.");
                        } finally {
                          setWmBusy(false);
                        }
                      }}
                      className="shrink-0 rounded-3xl border border-white/10 bg-white/[0.06] px-3 py-2 text-xs text-white/85 transition hover:border-white/20 hover:bg-white/[0.09] disabled:opacity-50"
                      disabled={wmBusy}
                    >
                      Add
                    </button>
                  </div>
                ))}
                <div className="pt-1 text-[11px] text-white/40">{WATCHMODE_ATTRIBUTION_TEXT}</div>
              </div>
            ) : null}
          </div>
        </header>

        <section className="mt-7">
          {filtered.length === 0 ? (
            <div className="rounded-4xl border border-white/10 bg-white/[0.03] p-6 shadow-soft">
              <p className="text-sm text-white/70">No events match your filters.</p>
              <p className="mt-2 text-xs text-white/45">
                Try switching to All, or clearing your search.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(({ event, parts }) => (
                <Link
                  key={event.id}
                  href={`/event/${encodeURIComponent(event.id)}`}
                  className="group block rounded-4xl border border-white/10 bg-white/[0.03] p-4 shadow-soft transition hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={classNames(
                            "inline-flex h-6 items-center rounded-full border px-2 text-[11px]",
                            event.type === "movie"
                              ? "border-white/15 bg-white/5 text-white/75"
                              : "border-white/15 bg-white/5 text-white/75"
                          )}
                        >
                          {event.type}
                        </span>
                        {event.sourceProvider === "watchmode" ? (
                          <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-white/45">
                            WM
                          </span>
                        ) : null}
                        {event.subtitle ? (
                          <span className="text-xs text-white/45">{event.subtitle}</span>
                        ) : null}
                      </div>
                      <h2
                        className="mt-2 truncate text-[18px] font-semibold tracking-[-0.01em]"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {event.title}
                      </h2>
                      <p className="mt-1 text-xs text-white/50">
                        {parts.isPast ? "Released" : "Counting down"}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <div className="rounded-3xl border border-white/10 bg-black/30 px-3 py-2">
                        <div className="text-[22px] font-semibold tracking-[-0.02em]">
                          {parts.isPast ? "00:00" : `${String(parts.hours).padStart(2, "0")}:${String(parts.minutes).padStart(2, "0")}`}
                        </div>
                        <div className="mt-0.5 text-[11px] text-white/55">
                          {parts.isPast ? "done" : `${parts.days}d ${String(parts.seconds).padStart(2, "0")}s`}
                        </div>
                      </div>
                      {event.sourceProvider === "watchmode" ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            const nextLocals = removeLocalEvent(event.id);
                            const seeded = getAirtimeEvents();
                            const merged = [...nextLocals, ...seeded.filter((x) => !nextLocals.some((l) => l.id === x.id))];
                            setEvents(merged);
                          }}
                          className="mt-2 rounded-3xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] text-white/55 transition hover:border-white/20 hover:bg-white/[0.05]"
                        >
                          Remove
                        </button>
                      ) : (
                        <div className="mt-2 text-[11px] text-white/35 opacity-0 transition group-hover:opacity-100">
                          open
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-10 text-center text-[11px] text-white/35">
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
            timezone-safe • minimal • live
          </span>
        </footer>
      </div>
    </main>
  );
}

function Segmented<T extends string>({
  value,
  onChange,
  items
}: {
  value: T;
  onChange: (v: T) => void;
  items: Array<{ value: T; label: string }>;
}) {
  return (
    <div className="inline-flex rounded-3xl border border-white/10 bg-black/20 p-1">
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            onClick={() => onChange(it.value)}
            className={classNames(
              "h-9 rounded-3xl px-3 text-xs transition",
              active
                ? "bg-white/10 text-white"
                : "text-white/55 hover:bg-white/5 hover:text-white/80"
            )}
            aria-pressed={active}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
