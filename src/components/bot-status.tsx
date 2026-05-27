"use client";

import { useParams } from "next/navigation";
import { useBotStatus } from "@/lib/use-bot-status";

export function BotStatus() {
  const params = useParams();
  const serverId = params?.serverId as string | undefined;
  const { status, latency } = useBotStatus(serverId);

  if (!serverId) return null;

  return (
    <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-1.5">
      {status === "online" ? (
        <>
          <div className="relative">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <div className="absolute inset-0 h-2 w-2 rounded-full bg-green-500 animate-ping" />
          </div>
          <span className="text-xs text-green-400 font-medium">Online</span>
          {latency && <span className="text-xs text-slate-500">{latency}ms</span>}
        </>
      ) : status === "offline" ? (
        <>
          <div className="h-2 w-2 rounded-full bg-red-500" />
          <span className="text-xs text-red-400 font-medium">Offline</span>
        </>
      ) : (
        <>
          <div className="h-2 w-2 rounded-full bg-slate-500 animate-pulse" />
          <span className="text-xs text-slate-400">Ellenőrzés...</span>
        </>
      )}
    </div>
  );
}
