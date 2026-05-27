"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Ticket, Mail, Settings, AlertCircle } from "lucide-react";

interface ActivityItem {
  id: string;
  type: "ticket_opened" | "ticket_closed" | "config_change";
  userId?: string;
  description?: string;
  timestamp: string; // ISO string
}

interface ActivityFeedProps {
  activities?: ActivityItem[];
}

function getRelativeTime(timestamp: string, t: (key: any) => string): string {
  const now = new Date();
  const time = new Date(timestamp);
  const diffMs = now.getTime() - time.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 10) return t("just_now");
  if (diffSeconds < 60) return `${diffSeconds} ${t("seconds_ago")}`;
  if (diffMinutes < 60) return `${diffMinutes} ${t("minutes_ago")}`;
  if (diffHours < 24) return `${diffHours} ${t("hours_ago")}`;
  return `${diffDays} ${t("days_ago")}`;
}

function getActivityIcon(type: ActivityItem["type"]) {
  switch (type) {
    case "ticket_opened":
      return { icon: Ticket, color: "text-blue-500", bg: "bg-blue-500/10" };
    case "ticket_closed":
      return { icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" };
    case "config_change":
      return { icon: Settings, color: "text-purple-500", bg: "bg-purple-500/10" };
    default:
      return { icon: AlertCircle, color: "text-gray-500", bg: "bg-gray-500/10" };
  }
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  const { t } = useLanguage();

  // Fallback to static data if no activities provided
  const displayActivities: ActivityItem[] = activities && activities.length > 0
    ? activities
    : [
        {
          id: "static-1",
          type: "config_change",
          description: t("bot_connected"),
          timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
        },
        {
          id: "static-2",
          type: "config_change",
          description: t("welcome_enabled"),
          timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        },
        {
          id: "static-3",
          type: "ticket_opened",
          description: t("ticket_panel_created"),
          timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        },
        {
          id: "static-4",
          type: "config_change",
          description: t("log_channel_configured"),
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        },
      ];

  return (
    <Card className="border bg-card p-6">
      <h3 className="mb-4 text-lg font-semibold text-white">{t("recent_activity")}</h3>
      <div className="space-y-4">
        {displayActivities.slice(0, 10).map((activity) => {
          const { icon: Icon, color, bg } = getActivityIcon(activity.type);
          const label = activity.description || t(activity.type as any);
          const timeAgo = getRelativeTime(activity.timestamp, t);

          return (
            <div key={activity.id} className="flex items-start gap-3">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${bg}`}>
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {activity.userId && (
                    <span className="mr-2 text-muted-foreground">{activity.userId}</span>
                  )}
                  {timeAgo}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
