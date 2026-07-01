"use client";

import { useCallback, useEffect, useState } from "react";
import {
  APPLE_STORAGE_KEY,
  DEFAULT_APPLE_METRICS,
  type AppleConnection,
  type AppleTrackerMetrics,
} from "@/types/auth";

const DEFAULT_CONNECTION: AppleConnection = {
  connected: false,
  provider: "apple",
  metrics: { ...DEFAULT_APPLE_METRICS },
};

function readConnection(): AppleConnection {
  if (typeof window === "undefined") return DEFAULT_CONNECTION;
  try {
    const raw = localStorage.getItem(APPLE_STORAGE_KEY);
    if (!raw) return DEFAULT_CONNECTION;
    return { ...DEFAULT_CONNECTION, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CONNECTION;
  }
}

export function useAppleConnection() {
  const [connection, setConnection] = useState<AppleConnection>(DEFAULT_CONNECTION);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConnection(readConnection());
    setReady(true);
  }, []);

  const persist = useCallback((next: AppleConnection) => {
    setConnection(next);
    localStorage.setItem(APPLE_STORAGE_KEY, JSON.stringify(next));
  }, []);

  const connect = useCallback(
    (appleIdHint?: string) => {
      persist({
        connected: true,
        provider: "apple",
        appleIdHint: appleIdHint ?? "••••@privaterelay.appleid.com",
        connectedAt: new Date().toISOString(),
        lastSyncAt: new Date().toISOString(),
        metrics: { ...DEFAULT_APPLE_METRICS },
        healthKitNote:
          "Sleep and mindful minutes will inform your Mind Compass patterns when synced.",
      });
    },
    [persist]
  );

  const disconnect = useCallback(() => {
    localStorage.removeItem(APPLE_STORAGE_KEY);
    setConnection(DEFAULT_CONNECTION);
  }, []);

  const updateMetrics = useCallback(
    (metrics: Partial<AppleTrackerMetrics>) => {
      const next = {
        ...readConnection(),
        metrics: { ...readConnection().metrics, ...metrics },
        lastSyncAt: new Date().toISOString(),
      };
      persist(next);
    },
    [persist]
  );

  const syncNow = useCallback(() => {
    const next = { ...readConnection(), lastSyncAt: new Date().toISOString() };
    persist(next);
  }, [persist]);

  return { connection, ready, connect, disconnect, updateMetrics, syncNow };
}
