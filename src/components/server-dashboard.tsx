"use client";

import { useLanguage } from "@/contexts/language-context";
import { FeatureCard } from "@/components/feature-card";
import { SetupProgress } from "@/components/setup-progress";
import { QuickActions } from "@/components/quick-actions";
import { ActivityFeed } from "@/components/activity-feed";
import { Card } from "@/components/ui/card";
import { useBotStatus } from "@/lib/use-bot-status";
import {
  MessageSquare,
  Ticket,
  FileText,
  Users,
  Activity,
  Mail,
  Shield,
  Bot,
  BarChart3,
  Palette,
  CreditCard,
  TrendingUp,
} from "lucide-react";

interface ActivityItem {
  id: string;
  type: "ticket_opened" | "ticket_closed" | "config_change";
  userId?: string;
  description?: string;
  timestamp: string;
}

interface ServerDashboardProps {
  serverId: string;
  activeTickets: number;
  featuresEnabled: number;
  memberCount?: number | null;
  activities?: ActivityItem[];
  setupProgress: {
    welcomeConfigured: boolean;
    ticketsConfigured: boolean;
    logsConfigured: boolean;
    autoRoleConfigured: boolean;
  };
  featureStatus: {
    welcome: boolean;
    ticket: boolean;
    log: boolean;
    autoRole: boolean;
  };
}

export function ServerDashboard({
  serverId,
  activeTickets,
  featuresEnabled,
  memberCount,
  activities,
  setupProgress,
  featureStatus,
}: ServerDashboardProps) {
  const { t } = useLanguage();
  const { status } = useBotStatus(serverId);
  const botOnline = status === "online";
  const botLoading = status === "loading";

  return (
    <>
      {/* Top Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("active_tickets")}</p>
              <p className="mt-1 text-3xl font-bold text-white">{activeTickets}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
              <Ticket className="h-6 w-6 text-blue-500" />
            </div>
          </div>
        </Card>

        <Card className="border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("features_enabled")}</p>
              <p className="mt-1 text-3xl font-bold text-white">{featuresEnabled}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
              <Activity className="h-6 w-6 text-purple-500" />
            </div>
          </div>
        </Card>

        <Card className="border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("total_members")}</p>
              <p className="mt-1 text-3xl font-bold text-white">
                {memberCount != null ? memberCount.toLocaleString() : "-"}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
              <Users className="h-6 w-6 text-green-500" />
            </div>
          </div>
        </Card>

        <Card className="border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("bot_status")}</p>
              <p
                className={`mt-1 text-xl font-semibold ${
                  botLoading
                    ? "text-slate-400"
                    : botOnline
                      ? "text-green-500"
                      : "text-red-500"
                }`}
              >
                {botLoading ? "Ellenőrzés..." : botOnline ? t("bot_online") : t("bot_offline")}
              </p>
            </div>
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                botLoading
                  ? "bg-slate-500/10"
                  : botOnline
                    ? "bg-green-500/10"
                    : "bg-red-500/10"
              }`}
            >
              <Activity
                className={`h-6 w-6 ${
                  botLoading
                    ? "text-slate-400"
                    : botOnline
                      ? "text-green-500"
                      : "text-red-500"
                }`}
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Setup Progress & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <SetupProgress
          welcomeConfigured={setupProgress.welcomeConfigured}
          ticketsConfigured={setupProgress.ticketsConfigured}
          logsConfigured={setupProgress.logsConfigured}
          autoRoleConfigured={setupProgress.autoRoleConfigured}
          embedSenderReady={true}
        />
        <QuickActions />
      </div>

      {/* Features Grid */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-white">{t("features")}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Active Features */}
          <FeatureCard
            icon={MessageSquare}
            title={t("feature_welcome_title")}
            description={t("feature_welcome_desc")}
            status={featureStatus.welcome ? "enabled" : "disabled"}
            href={`/dashboard/${serverId}/welcome`}
          />

          <FeatureCard
            icon={Ticket}
            title={t("feature_ticket_title")}
            description={t("feature_ticket_desc")}
            status={featureStatus.ticket ? "enabled" : "disabled"}
            href={`/dashboard/${serverId}/tickets`}
          />

          <FeatureCard
            icon={FileText}
            title={t("feature_logs_title")}
            description={t("feature_logs_desc")}
            status={featureStatus.log ? "enabled" : "disabled"}
            href={`/dashboard/${serverId}/logs`}
          />

          <FeatureCard
            icon={Mail}
            title={t("feature_embed_title")}
            description={t("feature_embed_desc")}
            status="enabled"
            href={`/dashboard/${serverId}/embeds`}
          />

          <FeatureCard
            icon={Shield}
            title={t("feature_autorole_title")}
            description={t("feature_autorole_desc")}
            status={featureStatus.autoRole ? "enabled" : "disabled"}
            href={`/dashboard/${serverId}/roles`}
          />

          {/* Coming Soon Features */}
          <FeatureCard
            icon={Bot}
            title={t("feature_ai_ticket_title")}
            description={t("feature_ai_ticket_desc")}
            status="coming-soon"
          />

          <FeatureCard
            icon={BarChart3}
            title={t("feature_analytics_title")}
            description={t("feature_analytics_desc")}
            status="coming-soon"
          />

          <FeatureCard
            icon={TrendingUp}
            title={t("feature_insights_title")}
            description={t("feature_insights_desc")}
            status="coming-soon"
          />

          {/* Pro Features */}
          <FeatureCard
            icon={Palette}
            title={t("feature_branding_title")}
            description={t("feature_branding_desc")}
            status="pro"
          />

          <FeatureCard
            icon={CreditCard}
            title={t("feature_paid_roles_title")}
            description={t("feature_paid_roles_desc")}
            status="pro"
          />
        </div>
      </div>

      {/* Recent Activity */}
      <ActivityFeed activities={activities} />
    </>
  );
}
