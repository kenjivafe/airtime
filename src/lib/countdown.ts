export type CountdownParts = {
  totalMs: number;
  isPast: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function clampNonNegative(ms: number) {
  return ms < 0 ? 0 : ms;
}

export function getCountdownParts(targetMs: number, nowMs: number): CountdownParts {
  const raw = targetMs - nowMs;
  const isPast = raw <= 0;
  const totalMs = clampNonNegative(raw);

  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { totalMs, isPast, days, hours, minutes, seconds };
}

export function formatCountdown(parts: CountdownParts) {
  const dd = String(parts.days);
  const hh = String(parts.hours).padStart(2, "0");
  const mm = String(parts.minutes).padStart(2, "0");
  const ss = String(parts.seconds).padStart(2, "0");
  return `${dd}d ${hh}:${mm}:${ss}`;
}

export function formatExactLocal(iso: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(d);
}
