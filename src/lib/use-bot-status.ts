"use client";

import { useEffect, useState } from "react";

export type BotConnectionStatus = "online" | "offline" | "loading";

export function useBotStatus(serverId?: string) {
  const [status, setStatus] = useState<BotConnectionStatus>("loading");
  const [latency, setLatency] = useState<number | null>(null);

  useEffect(() => {
    if (!serverId) {
      setStatus("loading");
      setLatency(null);
      return;
    }

    let cancelled = false;

    const checkStatus = async () => {
      try {
        const start = Date.now();
        const res = await fetch(`/api/bot/status?guildId=${serverId}`);
        const ping = Date.now() - start;

        if (!res.ok) {
          if (!cancelled) {
            setStatus("offline");
            setLatency(null);
          }
          return;
        }

        const data = await res.json();
        if (!cancelled) {
          setStatus(data.online ? "online" : "offline");
          setLatency(data.online ? data.latency || ping : null);
        }
      } catch {
        if (!cancelled) {
          setStatus("offline");
          setLatency(null);
        }
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 30000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [serverId]);

  return { status, latency };
}
