"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ChannelSelector } from "@/components/selectors/channel-selector";
import { Loader2, FileText } from "lucide-react";
import { toast } from "sonner";

interface LogConfig {
  id: string;
  guildId: string;
  enabled: boolean;
  channelId: string | null;
  logJoinLeave: boolean;
  logTickets: boolean;
}

interface LogConfigFormProps {
  serverId: string;
  initialConfig: LogConfig;
}

export function LogConfigForm({ serverId, initialConfig }: LogConfigFormProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(initialConfig.enabled);
  const [channelId, setChannelId] = useState(initialConfig.channelId || "");
  const [logJoinLeave, setLogJoinLeave] = useState(initialConfig.logJoinLeave);
  const [logTickets, setLogTickets] = useState(initialConfig.logTickets);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (enabled && !channelId) {
      toast.error(t("error_invalid_channel"));
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`/api/guilds/${serverId}/logs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          channelId: enabled ? channelId : null,
          logJoinLeave,
          logTickets,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to save");
      }

      toast.success(t("logs_saved"));
      router.refresh();
    } catch (error) {
      console.error("Error saving log config:", error);
      toast.error(t("logs_error"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="border bg-card p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">{t("log_config")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t("log_config_desc")}</p>
      </div>

      <div className="space-y-6">
        {/* Enable Toggle */}
        <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4">
          <div>
            <Label htmlFor="enabled" className="text-base font-medium text-white">
              {t("enable_logs")}
            </Label>
            <p className="mt-1 text-sm text-muted-foreground">{t("enable_logs_desc")}</p>
          </div>
          <Switch id="enabled" checked={enabled} onCheckedChange={setEnabled} />
        </div>

        {/* Channel Selector */}
        <div className="space-y-2">
          <Label htmlFor="channel" className="text-white">
            {t("log_channel")}
          </Label>
          <ChannelSelector
            serverId={serverId}
            value={channelId}
            onValueChange={setChannelId}
            disabled={!enabled}
            filterType="text"
          />
          <p className="text-xs text-muted-foreground">All events will be logged to this channel</p>
        </div>

        {/* Log Options */}
        <div className="space-y-3 rounded-lg border border-border bg-secondary/20 p-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="logJoinLeave" className="text-sm font-medium text-white">
                {t("log_join_leave")}
              </Label>
              <p className="text-xs text-muted-foreground">{t("log_join_leave_desc")}</p>
            </div>
            <Switch
              id="logJoinLeave"
              checked={logJoinLeave}
              onCheckedChange={setLogJoinLeave}
              disabled={!enabled}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="logTickets" className="text-sm font-medium text-white">
                {t("log_tickets")}
              </Label>
              <p className="text-xs text-muted-foreground">{t("log_tickets_desc")}</p>
            </div>
            <Switch
              id="logTickets"
              checked={logTickets}
              onCheckedChange={setLogTickets}
              disabled={!enabled}
            />
          </div>
        </div>

        {/* Save Button */}
        <Button onClick={handleSave} disabled={saving || !enabled} className="w-full">
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("saving")}
            </>
          ) : (
            <>
              <FileText className="mr-2 h-4 w-4" />
              {t("save_config")}
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
