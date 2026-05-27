"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ChannelSelector } from "@/components/selectors/channel-selector";
import { WelcomeMessagePreview } from "@/components/welcome-message-preview";
import { Loader2, MessageSquare, TestTube } from "lucide-react";
import { toast } from "sonner";

interface WelcomeConfig {
  id: string;
  guildId: string;
  enabled: boolean;
  channelId: string | null;
  message: string;
}

interface WelcomeConfigFormProps {
  serverId: string;
  initialConfig: WelcomeConfig;
}

export function WelcomeConfigForm({ serverId, initialConfig }: WelcomeConfigFormProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(initialConfig.enabled);
  const [channelId, setChannelId] = useState(initialConfig.channelId || "");
  const [message, setMessage] = useState(initialConfig.message);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);

  const variables = [
    { key: "{user}", description: t("variable_user") },
    { key: "{server}", description: t("variable_server") },
    { key: "{memberCount}", description: t("variable_membercount") },
  ];

  const handleSave = async () => {
    // Validation
    if (enabled && !channelId) {
      toast.error(t("error_invalid_channel"));
      return;
    }

    if (enabled && !message.trim()) {
      toast.error("Please enter a welcome message");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`/api/guilds/${serverId}/welcome`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          channelId: enabled ? channelId : null,
          message,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to save");
      }

      toast.success(t("welcome_saved"));
      router.refresh();
    } catch (error) {
      console.error("Error saving welcome config:", error);
      toast.error(t("welcome_error"));
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async () => {
    if (!channelId) {
      toast.error(t("error_invalid_channel"));
      return;
    }

    setTesting(true);

    try {
      const response = await fetch(`/api/guilds/${serverId}/welcome/test`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channelId,
          message,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to send test");
      }

      toast.success(t("welcome_test_sent"));
    } catch (error) {
      console.error("Error sending test message:", error);
      toast.error("Failed to send test message");
    } finally {
      setTesting(false);
    }
  };

  const insertVariable = (variable: string) => {
    setMessage((prev) => prev + variable);
  };

  return (
    <div className="space-y-6">
      {/* Main Config Card */}
      <Card className="border bg-card p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white">{t("welcome_config")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t("welcome_config_desc")}</p>
        </div>

        <div className="space-y-6">
          {/* Enable Toggle */}
          <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4">
            <div>
              <Label htmlFor="enabled" className="text-base font-medium text-white">
                {t("enable_welcome")}
              </Label>
              <p className="mt-1 text-sm text-muted-foreground">{t("enable_welcome_desc")}</p>
            </div>
            <Switch id="enabled" checked={enabled} onCheckedChange={setEnabled} />
          </div>

          {/* Channel Selector */}
          <div className="space-y-2">
            <Label htmlFor="channel" className="text-white">
              {t("welcome_channel")}
            </Label>
            <ChannelSelector
              serverId={serverId}
              value={channelId}
              onValueChange={setChannelId}
              disabled={!enabled}
              filterType="text"
            />
          </div>

          {/* Message Editor */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-white">
              {t("welcome_message")}
            </Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t("welcome_message_placeholder")}
              rows={6}
              disabled={!enabled}
              className="resize-none font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              {message.length} / 2000 characters
            </p>
          </div>

          {/* Variable Helper */}
          <div className="rounded-lg border border-border bg-secondary/30 p-4">
            <h3 className="mb-3 text-sm font-semibold text-white">{t("available_variables")}</h3>
            <div className="space-y-2">
              {variables.map((variable) => (
                <button
                  key={variable.key}
                  onClick={() => insertVariable(variable.key)}
                  disabled={!enabled}
                  className="flex w-full items-start gap-3 rounded-lg border border-border bg-background p-3 text-left transition-colors hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <code className="flex-shrink-0 rounded bg-primary/10 px-2 py-1 text-xs font-mono text-primary">
                    {variable.key}
                  </code>
                  <span className="text-sm text-muted-foreground">{variable.description}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <Button onClick={handleSave} disabled={saving || !enabled} className="flex-1 sm:flex-none">
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("saving")}
                </>
              ) : (
                <>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  {t("save_config")}
                </>
              )}
            </Button>

            <Button
              variant="outline"
              onClick={handleTest}
              disabled={testing || !enabled || !channelId}
              className="flex-1 sm:flex-none"
            >
              {testing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("sending")}
                </>
              ) : (
                <>
                  <TestTube className="mr-2 h-4 w-4" />
                  {t("test_welcome")}
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Live Preview */}
      {enabled && message && (
        <WelcomeMessagePreview message={message} />
      )}
    </div>
  );
}
