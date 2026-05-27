"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ticket, Clock, CheckCircle2, TrendingUp, Users } from "lucide-react";

interface StaffLeaderboardEntry {
  staffId: string;
  ticketsClosed: number;
}

interface TicketStatsProps {
  totalTickets: number;
  openTickets: number;
  avgResolutionMs: number;
  closedToday: number;
  ticketsThisWeek: number;
  ticketsThisMonth: number;
  staffLeaderboard: StaffLeaderboardEntry[];
  ticketsPerDay: { date: string; count: number }[];
}

function formatResolutionTime(ms: number, t: (key: any) => string): string {
  if (ms === 0) return "-";
  const hours = ms / (1000 * 60 * 60);
  if (hours < 1) {
    const minutes = Math.round(ms / (1000 * 60));
    return `${minutes} ${t("minutes")}`;
  }
  if (hours >= 24) {
    const days = Math.round(hours / 24 * 10) / 10;
    return `${days} ${t("days")}`;
  }
  return `${Math.round(hours * 10) / 10} ${t("hours")}`;
}

export function TicketStats({
  totalTickets,
  openTickets,
  avgResolutionMs,
  closedToday,
  ticketsThisWeek,
  ticketsThisMonth,
  staffLeaderboard,
  ticketsPerDay,
}: TicketStatsProps) {
  const { t } = useLanguage();

  const maxTicketsInDay = Math.max(...ticketsPerDay.map((d) => d.count), 1);

  if (totalTickets === 0) {
    return (
      <Card className="border bg-card p-8">
        <div className="flex flex-col items-center justify-center text-center">
          <Ticket className="mb-4 h-12 w-12 text-muted-foreground" />
          <p className="text-lg text-muted-foreground">{t("no_ticket_data")}</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("total_tickets")}</p>
              <p className="mt-1 text-3xl font-bold text-white">{totalTickets}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
              <Ticket className="h-6 w-6 text-blue-500" />
            </div>
          </div>
        </Card>

        <Card className="border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("open_tickets")}</p>
              <p className="mt-1 text-3xl font-bold text-white">{openTickets}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
              <TrendingUp className="h-6 w-6 text-green-500" />
            </div>
          </div>
        </Card>

        <Card className="border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("avg_resolution")}</p>
              <p className="mt-1 text-2xl font-bold text-white">
                {formatResolutionTime(avgResolutionMs, t)}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
              <Clock className="h-6 w-6 text-purple-500" />
            </div>
          </div>
        </Card>

        <Card className="border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("closed_today")}</p>
              <p className="mt-1 text-3xl font-bold text-white">{closedToday}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10">
              <CheckCircle2 className="h-6 w-6 text-orange-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="border bg-card p-6">
          <p className="text-sm text-muted-foreground">{t("tickets_this_week")}</p>
          <p className="mt-1 text-2xl font-bold text-white">{ticketsThisWeek}</p>
        </Card>
        <Card className="border bg-card p-6">
          <p className="text-sm text-muted-foreground">{t("tickets_this_month")}</p>
          <p className="mt-1 text-2xl font-bold text-white">{ticketsThisMonth}</p>
        </Card>
      </div>

      {/* Tickets Per Day Chart */}
      <Card className="border bg-card">
        <CardHeader>
          <CardTitle className="text-white">{t("tickets_per_day")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2" style={{ height: "160px" }}>
            {ticketsPerDay.map((day) => {
              const height = maxTicketsInDay > 0
                ? Math.max((day.count / maxTicketsInDay) * 100, day.count > 0 ? 8 : 2)
                : 2;
              const dayLabel = new Date(day.date + "T00:00:00").toLocaleDateString(undefined, {
                weekday: "short",
              });
              return (
                <div key={day.date} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-medium text-white">{day.count}</span>
                  <div
                    className="w-full rounded-t-md bg-blue-500/80 transition-all"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-xs text-muted-foreground">{dayLabel}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Staff Leaderboard */}
      {staffLeaderboard.length > 0 && (
        <Card className="border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Users className="h-5 w-5" />
              {t("staff_leaderboard")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="grid grid-cols-3 border-b border-border pb-2">
                <span className="text-sm font-medium text-muted-foreground">#</span>
                <span className="text-sm font-medium text-muted-foreground">
                  {t("staff_member")}
                </span>
                <span className="text-right text-sm font-medium text-muted-foreground">
                  {t("tickets_closed")}
                </span>
              </div>
              {staffLeaderboard.map((entry, index) => (
                <div
                  key={entry.staffId}
                  className="grid grid-cols-3 items-center rounded-lg border border-border bg-background/50 px-3 py-3"
                >
                  <span className="text-sm font-bold text-white">
                    {index + 1}.
                  </span>
                  <span className="truncate text-sm text-white">
                    {entry.staffId}
                  </span>
                  <span className="text-right text-sm font-semibold text-blue-400">
                    {entry.ticketsClosed}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
