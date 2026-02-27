"use client";

import { useSyncExternalStore } from "react";

import { nowStore1s } from "@/lib/now-store";

export function useNowMs() {
  return useSyncExternalStore(
    nowStore1s.subscribe,
    nowStore1s.getSnapshot,
    () => 0
  );
}
