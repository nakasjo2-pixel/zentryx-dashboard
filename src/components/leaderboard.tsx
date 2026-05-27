"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Trophy } from "lucide-react";

interface UserLevelEntry {
  id: string;
  guildId: string;
  userId: string;
  xp: number;
  level: number;
  messages: number;
}

interface LeaderboardProps {
  entries: UserLevelEntry[];
}

export function Leaderboard({ entries }: LeaderboardProps) {
  const { t } = useLanguage();

  if (entries.length === 0) {
    return (
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="h-6 w-6 text-yellow-400" />
          <h2 className="text-xl font-semibold text-white">{t("leaderboard")}</h2>
        </div>
        <p className="text-slate-400">{t("no_leaderboard_data")}</p>
      </Card>
    );
  }

  return (
    <Card className="border-slate-800 bg-slate-900/50 p-6">
      <div className="flex items-center gap-3 mb-4">
        <Trophy className="h-6 w-6 text-yellow-400" />
        <h2 className="text-xl font-semibold text-white">{t("leaderboard")}</h2>
      </div>

      <div className="space-y-2">
        {entries.map((entry, index) => {
          const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`;
          return (
            <div
              key={entry.id}
              className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/50 p-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 text-center text-lg">{medal}</span>
                <div>
                  <p className="text-sm font-medium text-white">{entry.userId}</p>
                  <p className="text-xs text-slate-400">{entry.messages} messages</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-purple-400">Level {entry.level}</p>
                <p className="text-xs text-slate-400">{entry.xp} XP</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
