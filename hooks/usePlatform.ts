"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const getSnapshot = () => {
  if (typeof window === "undefined") return false;
  const platform = window.navigator?.userAgent || window.navigator?.platform || "";
  return /Mac|iPhone|iPod|iPad/i.test(platform);
};

const getServerSnapshot = () => false;

export function usePlatform() {
  const isMac = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return {
    isMac,
    shortcutLabel: isMac ? "⌘K" : "Ctrl+K",
  };
}
