export function watchmodeEventId(id: number): string {
  return `wm-${id}`;
}

export function parseWatchmodeEventId(id: string): { id: number } | null {
  const m = /^wm-(\d+)$/.exec(id);
  if (!m) return null;
  const num = Number(m[1]);
  if (!Number.isFinite(num) || num <= 0) return null;
  return { id: num };
}
