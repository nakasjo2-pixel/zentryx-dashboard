"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { ChannelSelector } from "@/components/selectors/channel-selector";
import { Loader2, TrendingUp } from "lucide-react";
import { toast } from "sonner";

interface LevelConfig {
  id: string;
  guildId: string;
  enabled: boolean;
  xpPerMessage: number;
  xpCooldown: number;
  levelUpChannel: string | null;
  levelUpMessage: string;
}

interface LevelConfigFormProps {
  serverId: string;
  initialConfig: LevelConfig | null;
}

export function LevelConfigForm({ serverId, initialConfig }: LevelConfigFormProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(initialConfig?.enabled ?? false);
  const [xpPerMessage, setXpPerMessage] = useState(initialConfig?.xpPerMessage ?? 15);
  const [xpCooldown, setXpCooldown] = useState(initialConfig?.xpCooldown ?? 60000);
  const [levelUpChannel, setLevelUpChannel] = useState(initialConfig?.levelUpChannel ?? "");
  const [levelUpMessage, setLevelUpMessage] = useState(
    initialConfig?.levelUpMessage ?? "🎉 {user} leveled up to **Level {level}**!"
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/guilds/${serverId}/leveling`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          xpPerMessage,
          xpCooldown,
          levelUpChannel: levelUpChannel || null,
          levelUpMessage,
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
        <TrendingUp className="h-6 w-6 text-green-400" />
        <h2 className="text-xl font-semibold text-white">{t("leveling")}</h2>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Label className="text-white">{t("enabled")}</Label>
          <Switch checked={enabled} onCheckedChange={setEnabled} />
        </div>

        {enabled && (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-400">{t("xp_per_message")}</Label>
                <Input
                  type="number"
                  min={1}
                  max={100}
                  value={xpPerMessage}
                  onChange={(e) => setXpPerMessage(Number(e.target.value))}
                  className="mt-1 border-slate-700 bg-slate-800 text-white"
                />
              </div>
              <div>
                <Label className="text-slate-400">{t("xp_cooldown")}</Label>
                <Input
                  type="number"
                  min={5000}
                  max={300000}
                  step={5000}
                  value={xpCooldown}
                  onChange={(e) => setXpCooldown(Number(e.target.value))}
                  className="mt-1 border-slate-700 bg-slate-800 text-white"
                />
                <p className="mt-1 text-xs text-slate-500">{Math.round(xpCooldown / 1000)}s</p>
              </div>
            </div>

            <div>
              <Label className="text-slate-400">{t("level_up_channel")}</Label>
              <ChannelSelector
                serverId={serverId}
                value={levelUpChannel}
                onValueChange={setLevelUpChannel}
                placeholder={t("level_up_channel_placeholder")}
              />
            </div>

            <div>
              <Label className="text-slate-400">{t("level_up_message")}</Label>
              <Input
                value={levelUpMessage}
                onChange={(e) => setLevelUpMessage(e.target.value)}
                className="mt-1 border-slate-700 bg-slate-800 text-white"
                placeholder="🎉 {user} leveled up to **Level {level}**!"
              />
              <p className="mt-1 text-xs text-slate-500">
                {t("level_up_message_help")}
              </p>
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
