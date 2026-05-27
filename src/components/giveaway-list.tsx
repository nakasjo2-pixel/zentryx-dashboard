"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Gift } from "lucide-react";

interface Giveaway {
  id: string;
  guildId: string;
  channelId: string;
  prize: string;
  winners: number;
  endsAt: Date | string;
  ended: boolean;
  hostedBy: string;
  entries: string[];
  createdAt: Date | string;
}

interface GiveawayListProps {
  giveaways: Giveaway[];
}

export function GiveawayList({ giveaways }: GiveawayListProps) {
  const { t } = useLanguage();

  if (giveaways.length === 0) {
    return (
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Gift className="h-6 w-6 text-purple-400" />
          <h2 className="text-xl font-semibold text-white">{t("giveaways")}</h2>
        </div>
        <p className="text-slate-400">{t("no_giveaways")}</p>
      </Card>
    );
  }

  return (
    <Card className="border-slate-800 bg-slate-900/50 p-6">
      <div className="flex items-center gap-3 mb-4">
        <Gift className="h-6 w-6 text-purple-400" />
        <h2 className="text-xl font-semibold text-white">{t("giveaways")} ({giveaways.length})</h2>
      </div>

      <div className="space-y-3">
        {giveaways.map((giveaway) => (
          <div
            key={giveaway.id}
            className="rounded-lg border border-slate-700 bg-slate-800/50 p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">{giveaway.prize}</p>
                <p className="text-xs text-slate-400 mt-1">
                  {giveaway.entries.length} {t("entries")} • {giveaway.winners} {t("winner_count")}
                </p>
              </div>
              <div className="text-right">
                <span
                  className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                    giveaway.ended
                      ? "bg-red-500/10 text-red-400"
                      : "bg-green-500/10 text-green-400"
                  }`}
                >
                  {giveaway.ended ? t("ended") : t("active")}
                </span>
                <p className="text-xs text-slate-500 mt-1">
                  {new Date(giveaway.endsAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
