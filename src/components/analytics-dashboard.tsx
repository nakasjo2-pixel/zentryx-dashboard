"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { BarChart3, Ticket, AlertTriangle, TrendingUp, Gift, MessageSquarePlus } from "lucide-react";

interface AnalyticsData {
  tickets: {
    total: number;
    open: number;
    last7Days: number;
    byDay: { date: string; count: number }[];
  };
  moderation: {
    totalWarnings: number;
    warningsLast7Days: number;
  };
  leveling: {
    totalUsers: number;
    topUsers: { userId: string; level: number; xp: number }[];
  };
  giveaways: {
    total: number;
    active: number;
  };
  suggestions: {
    total: number;
  };
}

interface AnalyticsDashboardProps {
  serverId: string;
}

export function AnalyticsDashboard({ serverId }: AnalyticsDashboardProps) {
  const { t } = useLanguage();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/guilds/${serverId}/analytics`)
      .then((res) => res.json())
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [serverId]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="border-slate-800 bg-slate-900/50 p-6 animate-pulse">
            <div className="h-20 bg-slate-800 rounded" />
          </Card>
        ))}
      </div>
    );
  }

  if (!data) {
    return <p className="text-slate-400">{t("error")}</p>;
  }

  const maxTickets = Math.max(...data.tickets.byDay.map((d) => d.count), 1);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={<Ticket className="h-5 w-5 text-blue-400" />}
          label={t("tickets")}
          value={data.tickets.total}
          sub={`${data.tickets.open} ${t("active").toLowerCase()} • ${data.tickets.last7Days} ${t("last_7_days")}`}
        />
        <StatCard
          icon={<AlertTriangle className="h-5 w-5 text-yellow-400" />}
          label={t("warnings")}
          value={data.moderation.totalWarnings}
          sub={`${data.moderation.warningsLast7Days} ${t("last_7_days")}`}
        />
        <StatCard
          icon={<TrendingUp className="h-5 w-5 text-green-400" />}
          label={t("leveling")}
          value={data.leveling.totalUsers}
          sub={t("active_users")}
        />
        <StatCard
          icon={<Gift className="h-5 w-5 text-purple-400" />}
          label={t("giveaways")}
          value={data.giveaways.total}
          sub={`${data.giveaways.active} ${t("active").toLowerCase()}`}
        />
        <StatCard
          icon={<MessageSquarePlus className="h-5 w-5 text-cyan-400" />}
          label={t("suggestions")}
          value={data.suggestions.total}
          sub={t("total")}
        />
        <StatCard
          icon={<BarChart3 className="h-5 w-5 text-pink-400" />}
          label={t("ticket_activity")}
          value={data.tickets.last7Days}
          sub={t("last_7_days")}
        />
      </div>

      {/* Ticket Activity Chart */}
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <h3 className="mb-4 text-lg font-semibold text-white">{t("ticket_activity")} — {t("last_7_days")}</h3>
        <div className="flex items-end gap-2 h-40">
          {data.tickets.byDay.map((day) => (
            <div key={day.date} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-xs text-slate-400">{day.count}</span>
              <div
                className="w-full rounded-t bg-gradient-to-t from-purple-500 to-blue-500 transition-all"
                style={{ height: `${(day.count / maxTickets) * 100}%`, minHeight: day.count > 0 ? "8px" : "2px" }}
              />
              <span className="text-xs text-slate-500">
                {new Date(day.date).toLocaleDateString("hu-HU", { weekday: "short" })}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Top Level Users */}
      {data.leveling.topUsers.length > 0 && (
        <Card className="border-slate-800 bg-slate-900/50 p-6">
          <h3 className="mb-4 text-lg font-semibold text-white">{t("leaderboard")} — Top 5</h3>
          <div className="space-y-2">
            {data.leveling.topUsers.map((user, i) => {
              const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`;
              return (
                <div
                  key={user.userId}
                  className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{medal}</span>
                    <span className="text-sm text-white">{user.userId}</span>
                  </div>
                  <span className="text-sm font-bold text-purple-400">Level {user.level}</span>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  sub: string;
}) {
  return (
    <Card className="border-slate-800 bg-slate-900/50 p-6">
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <span className="text-sm text-slate-400">{label}</span>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{sub}</p>
    </Card>
  );
}
