"use client";

import { useCallback, useEffect, useState } from "react";
import type { FoodListingDTO, ImpactStatsDTO } from "@/lib/types";

interface UseLiveListingsOptions {
  status?: string;
  dietary?: string;
  search?: string;
  mine?: boolean;
}

export function useLiveListings(options: UseLiveListingsOptions = {}) {
  const {
    status = "ACTIVE",
    dietary = "ALL",
    search = "",
    mine = false,
  } = options;

  const [listings, setListings] = useState<FoodListingDTO[]>([]);
  const [stats, setStats] = useState<ImpactStatsDTO>({
    totalMealsRescued: 0,
    totalKgSaved: 0,
    activeListingsCount: 0,
    inTransitCount: 0,
    partnerOrgsCount: 0,
    avgRescueMinutes: 19,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sseConnected, setSseConnected] = useState(false);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const fetchListings = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      try {
        const params = new URLSearchParams();
        if (status) params.set("status", status);
        if (dietary) params.set("dietary", dietary);
        if (search) params.set("search", search);
        if (mine) params.set("mine", "true");

        const res = await fetch(`/api/food-listings?${params.toString()}`, {
          cache: "no-store",
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Unable to fetch listings.");
        }
        setListings(data.listings || []);
        if (data.stats) setStats(data.stats);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Network error.");
      } finally {
        setLoading(false);
      }
    },
    [status, dietary, search, mine]
  );

  useEffect(() => {
    fetchListings(false);
  }, [fetchListings]);

  // 1-second tick for live freshness countdown timers
  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Real-time SSE subscription + 8s polling fallback
  useEffect(() => {
    let source: EventSource | null = null;
    try {
      source = new EventSource("/api/events");
      source.onopen = () => setSseConnected(true);
      source.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data);
          if (parsed.type && parsed.type !== "connected") {
            fetchListings(true);
          }
        } catch {
          // Ignore malformed event payloads
        }
      };
      source.onerror = () => {
        setSseConnected(false);
      };
    } catch {
      setSseConnected(false);
    }

    const fallbackInterval = setInterval(() => {
      fetchListings(true);
    }, 8000);

    return () => {
      if (source) source.close();
      clearInterval(fallbackInterval);
    };
  }, [fetchListings]);

  return {
    listings,
    stats,
    loading,
    error,
    sseConnected,
    nowMs,
    refetch: () => fetchListings(true),
  };
}

export function formatCountdown(expiresAtIso: string, nowMs: number) {
  const diffMs = new Date(expiresAtIso).getTime() - nowMs;
  if (diffMs <= 0) {
    return {
      expired: true,
      urgent: false,
      warning: false,
      label: "00:00:00",
      minutesLeft: 0,
    };
  }
  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  const minutesLeft = Math.ceil(diffMs / 60000);
  return {
    expired: false,
    urgent: minutesLeft <= 20,
    warning: minutesLeft > 20 && minutesLeft <= 60,
    label: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
    minutesLeft,
  };
}
