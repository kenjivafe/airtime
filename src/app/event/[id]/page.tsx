import Link from "next/link";
import { notFound } from "next/navigation";

import { getAirtimeEventById } from "@/lib/airtime-events";
import { watchmodeGetTitleDetails } from "@/lib/watchmode-client";
import { parseWatchmodeEventId } from "@/lib/watchmode-id";
import { airtimeEventFromWatchmodeTitle } from "@/lib/watchmode-mapping";
import { EventCountdownPanel } from "@/components/airtime/event-countdown-panel";

export default async function Page({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);

  let event = getAirtimeEventById(decodedId);

  if (!event) {
    const parsed = parseWatchmodeEventId(decodedId);
    if (!parsed) return notFound();

    try {
      const details = await watchmodeGetTitleDetails(parsed);
      const mapped = airtimeEventFromWatchmodeTitle(details);
      if (!mapped) return notFound();
      event = mapped;
    } catch {
      return notFound();
    }
  }

  return (
    <main className="min-h-screen">
      <div className="mx-auto w-full max-w-[560px] px-4 pb-20 pt-8">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="rounded-3xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/70 transition hover:border-white/20 hover:bg-white/[0.05]"
          >
            Back
          </Link>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-white/50">
            {event.type}
          </span>
        </div>

        <h1
          className="mt-6 text-[32px] leading-[1.03] tracking-[-0.02em]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {event.title}
        </h1>
        {event.subtitle ? (
          <p className="mt-2 text-sm text-white/55">{event.subtitle}</p>
        ) : null}

        {event.posterUrl ? (
          <div className="mt-5 overflow-hidden rounded-4xl border border-white/10 bg-white/[0.02] shadow-soft">
            <img
              src={event.posterUrl}
              alt={event.title}
              className="h-auto w-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        ) : null}

        <div className="mt-6">
          <EventCountdownPanel event={event} />
        </div>

        <div className="mt-7 rounded-4xl border border-white/10 bg-white/[0.03] p-5 shadow-soft">
          <div className="text-xs text-white/55">Notes</div>
          <div className="mt-2 text-sm text-white/75">
            Times are shown in your local timezone for clarity.
          </div>
          {event.sourceUrl ? (
            <div className="mt-2 text-xs text-white/45">
              Source: <a className="underline decoration-white/20 underline-offset-2 hover:decoration-white/40" href={event.sourceUrl} target="_blank" rel="noreferrer">{event.sourceProvider ?? "external"}</a>
            </div>
          ) : null}
          {event.sourceTimeZone ? (
            <div className="mt-2 text-xs text-white/45">
              Source timezone metadata: {event.sourceTimeZone}
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
