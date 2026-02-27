type NowListener = (nowMs: number) => void;

type NowStore = {
  getSnapshot: () => number;
  subscribe: (listener: NowListener) => () => void;
};

function createNowStore(intervalMs: number): NowStore {
  let nowMs = 0;
  const listeners = new Set<NowListener>();

  const emit = () => {
    nowMs = Date.now();
    for (const l of listeners) l(nowMs);
  };

  let timer: ReturnType<typeof setInterval> | null = null;
  let stopVisibility: (() => void) | null = null;

  const start = () => {
    if (timer) return;
    timer = setInterval(emit, intervalMs);

    if (typeof document === "undefined") {
      stopVisibility = null;
      return;
    }

    const onVisibility = () => emit();
    document.addEventListener("visibilitychange", onVisibility);
    stopVisibility = () => document.removeEventListener("visibilitychange", onVisibility);
  };

  return {
    getSnapshot: () => nowMs,
    subscribe: (listener) => {
      listeners.add(listener);
      if (listeners.size === 1) {
        start();
      }

      return () => {
        listeners.delete(listener);
        if (listeners.size === 0 && timer) {
          clearInterval(timer);
          timer = null;
          stopVisibility?.();
          stopVisibility = null;
        }
      };
    }
  };
}

export const nowStore1s = createNowStore(1000);
