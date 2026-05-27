"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Loader2, Shield } from "lucide-react";
import { toast } from "sonner";

interface ModerationConfig {
  id: string;
  guildId: string;
  enabled: boolean;
  antiSpamEnabled: boolean;
  antiSpamMaxMessages: number;
  antiSpamInterval: number;
  antiInviteEnabled: boolean;
  antiMassMention: boolean;
  massMentionLimit: number;
}

interface ModerationConfigFormProps {
  serverId: string;
  initialConfig: ModerationConfig | null;
}

export function ModerationConfigForm({ serverId, initialConfig }: ModerationConfigFormProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(initialConfig?.enabled ?? false);
  const [antiSpamEnabled, setAntiSpamEnabled] = useState(initialConfig?.antiSpamEnabled ?? false);
  const [antiSpamMaxMessages, setAntiSpamMaxMessages] = useState(initialConfig?.antiSpamMaxMessages ?? 5);
  const [antiSpamInterval, setAntiSpamInterval] = useState(initialConfig?.antiSpamInterval ?? 5000);
  const [antiInviteEnabled, setAntiInviteEnabled] = useState(initialConfig?.antiInviteEnabled ?? false);
  const [antiMassMention, setAntiMassMention] = useState(initialConfig?.antiMassMention ?? false);
  const [massMentionLimit, setMassMentionLimit] = useState(initialConfig?.massMentionLimit ?? 5);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/guilds/${serverId}/moderation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          antiSpamEnabled,
          antiSpamMaxMessages,
          antiSpamInterval,
          antiInviteEnabled,
          antiMassMention,
          massMentionLimit,
        }),
      });

      if (!res.ok) throw new Error();
      toast.success(t("save_success"));
      router.refresh();
    } catch {
      toast.error(t("save_error"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="border-slate-800 bg-slate-900/50 p-6">
      <div className="mb-6 flex items-center gap-3">
        <Shield className="h-6 w-6 text-red-400" />
        <h2 className="text-xl font-semibold text-white">{t("moderation")}</h2>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Label className="text-white">{t("enabled")}</Label>
          <Switch checked={enabled} onCheckedChange={setEnabled} />
        </div>

        {enabled && (
          <>
            <div className="rounded-lg border border-slate-700 p-4 space-y-4">
              <h3 className="font-medium text-white">{t("anti_spam")}</h3>
              <div className="flex items-center justify-between">
                <Label className="text-slate-300">{t("anti_spam_enabled")}</Label>
                <Switch checked={antiSpamEnabled} onCheckedChange={setAntiSpamEnabled} />
              </div>
              {antiSpamEnabled && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-slate-400">{t("max_messages")}</Label>
                    <Input
                      type="number"
                      min={2}
                      max={20}
                      value={antiSpamMaxMessages}
                      onChange={(e) => setAntiSpamMaxMessages(Number(e.target.value))}
                      className="mt-1 border-slate-700 bg-slate-800 text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-400">{t("interval_ms")}</Label>
                    <Input
                      type="number"
                      min={1000}
                      max={30000}
                      step={1000}
                      value={antiSpamInterval}
                      onChange={(e) => setAntiSpamInterval(Number(e.target.value))}
                      className="mt-1 border-slate-700 bg-slate-800 text-white"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-lg border border-slate-700 p-4 space-y-4">
              <h3 className="font-medium text-white">{t("anti_invite")}</h3>
              <div className="flex items-center justify-between">
                <Label className="text-slate-300">{t("anti_invite_enabled")}</Label>
                <Switch checked={antiInviteEnabled} onCheckedChange={setAntiInviteEnabled} />
              </div>
            </div>

            <div className="rounded-lg border border-slate-700 p-4 space-y-4">
              <h3 className="font-medium text-white">{t("anti_mass_mention")}</h3>
              <div className="flex items-center justify-between">
                <Label className="text-slate-300">{t("anti_mass_mention_enabled")}</Label>
                <Switch checked={antiMassMention} onCheckedChange={setAntiMassMention} />
              </div>
              {antiMassMention && (
                <div>
                  <Label className="text-slate-400">{t("mention_limit")}</Label>
                  <Input
                    type="number"
                    min={2}
                    max={30}
                    value={massMentionLimit}
                    onChange={(e) => setMassMentionLimit(Number(e.target.value))}
                    className="mt-1 border-slate-700 bg-slate-800 text-white"
                  />
                </div>
              )}
            </div>
          </>
        )}

        <Button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
        >
          {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {t("save")}
        </Button>
      </div>
    </Card>
  );
}
