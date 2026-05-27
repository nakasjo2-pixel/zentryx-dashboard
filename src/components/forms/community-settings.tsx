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
import { RoleSelector } from "@/components/selectors/role-selector";
import { Loader2, MessageSquarePlus, Cake, Mic, ShieldCheck, Siren } from "lucide-react";
import { toast } from "sonner";

interface CommunitySettingsProps {
  serverId: string;
  suggestionConfig: any;
  birthdayConfig: any;
  tempVoiceConfig: any;
  verificationConfig: any;
  antiRaidConfig: any;
}

export function CommunitySettings({
  serverId,
  suggestionConfig,
  birthdayConfig,
  tempVoiceConfig,
  verificationConfig,
  antiRaidConfig,
}: CommunitySettingsProps) {
  const router = useRouter();
  const { t } = useLanguage();

  // Suggestion state
  const [sugEnabled, setSugEnabled] = useState(suggestionConfig?.enabled ?? false);
  const [sugChannel, setSugChannel] = useState(suggestionConfig?.channelId ?? "");

  // Birthday state
  const [bdEnabled, setBdEnabled] = useState(birthdayConfig?.enabled ?? false);
  const [bdChannel, setBdChannel] = useState(birthdayConfig?.channelId ?? "");
  const [bdRole, setBdRole] = useState(birthdayConfig?.roleId ?? "");
  const [bdMessage, setBdMessage] = useState(birthdayConfig?.message ?? "🎂 Boldog születésnapot, {user}! 🎉");

  // Temp voice state
  const [tvEnabled, setTvEnabled] = useState(tempVoiceConfig?.enabled ?? false);
  const [tvCreatorChannel, setTvCreatorChannel] = useState(tempVoiceConfig?.creatorChannelId ?? "");

  // Verification state
  const [verEnabled, setVerEnabled] = useState(verificationConfig?.enabled ?? false);
  const [verRole, setVerRole] = useState(verificationConfig?.roleId ?? "");
  const [verChannel, setVerChannel] = useState(verificationConfig?.channelId ?? "");
  const [verMessage, setVerMessage] = useState(verificationConfig?.message ?? "Kattints a gombra a szerverre való belépéshez!");

  // Anti-raid state
  const [arEnabled, setArEnabled] = useState(antiRaidConfig?.enabled ?? false);
  const [arThreshold, setArThreshold] = useState(antiRaidConfig?.joinThreshold ?? 10);
  const [arInterval, setArInterval] = useState(antiRaidConfig?.joinInterval ?? 10000);
  const [arAction, setArAction] = useState(antiRaidConfig?.action ?? "lockdown");
  const [arChannel, setArChannel] = useState(antiRaidConfig?.notifyChannelId ?? "");

  const [saving, setSaving] = useState<string | null>(null);

  const saveSection = async (section: string, endpoint: string, data: any) => {
    setSaving(section);
    try {
      const res = await fetch(`/api/guilds/${serverId}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      toast.success(t("save_success"));
      router.refresh();
    } catch {
      toast.error(t("save_error"));
    } finally {
      setSaving(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Suggestions */}
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <div className="mb-4 flex items-center gap-3">
          <MessageSquarePlus className="h-6 w-6 text-blue-400" />
          <h2 className="text-xl font-semibold text-white">{t("suggestions")}</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-white">{t("enabled")}</Label>
            <Switch checked={sugEnabled} onCheckedChange={setSugEnabled} />
          </div>
          {sugEnabled && (
            <div>
              <Label className="text-slate-400">{t("suggestion_channel")}</Label>
              <ChannelSelector serverId={serverId} value={sugChannel} onValueChange={setSugChannel} />
            </div>
          )}
          <Button
            onClick={() => saveSection("sug", "suggestions", { enabled: sugEnabled, channelId: sugChannel || null })}
            disabled={saving === "sug"}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
          >
            {saving === "sug" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("save")}
          </Button>
        </div>
      </Card>

      {/* Birthday */}
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <div className="mb-4 flex items-center gap-3">
          <Cake className="h-6 w-6 text-pink-400" />
          <h2 className="text-xl font-semibold text-white">{t("birthday_system")}</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-white">{t("enabled")}</Label>
            <Switch checked={bdEnabled} onCheckedChange={setBdEnabled} />
          </div>
          {bdEnabled && (
            <>
              <div>
                <Label className="text-slate-400">{t("birthday_channel")}</Label>
                <ChannelSelector serverId={serverId} value={bdChannel} onValueChange={setBdChannel} />
              </div>
              <div>
                <Label className="text-slate-400">{t("birthday_role")}</Label>
                <RoleSelector serverId={serverId} value={bdRole} onValueChange={setBdRole} />
              </div>
              <div>
                <Label className="text-slate-400">{t("birthday_message")}</Label>
                <Input
                  value={bdMessage}
                  onChange={(e) => setBdMessage(e.target.value)}
                  className="mt-1 border-slate-700 bg-slate-800 text-white"
                />
              </div>
            </>
          )}
          <Button
            onClick={() => saveSection("bd", "birthday", { enabled: bdEnabled, channelId: bdChannel || null, roleId: bdRole || null, message: bdMessage })}
            disabled={saving === "bd"}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
          >
            {saving === "bd" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("save")}
          </Button>
        </div>
      </Card>

      {/* Temp Voice */}
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <div className="mb-4 flex items-center gap-3">
          <Mic className="h-6 w-6 text-green-400" />
          <h2 className="text-xl font-semibold text-white">{t("temp_voice")}</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-white">{t("enabled")}</Label>
            <Switch checked={tvEnabled} onCheckedChange={setTvEnabled} />
          </div>
          {tvEnabled && (
            <div>
              <Label className="text-slate-400">{t("creator_channel")}</Label>
              <ChannelSelector serverId={serverId} value={tvCreatorChannel} onValueChange={setTvCreatorChannel} />
              <p className="mt-1 text-xs text-slate-500">{t("creator_channel_help")}</p>
            </div>
          )}
          <Button
            onClick={() => saveSection("tv", "tempvoice", { enabled: tvEnabled, creatorChannelId: tvCreatorChannel || null, categoryId: null })}
            disabled={saving === "tv"}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
          >
            {saving === "tv" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("save")}
          </Button>
        </div>
      </Card>

      {/* Verification */}
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <div className="mb-4 flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-emerald-400" />
          <h2 className="text-xl font-semibold text-white">{t("verification")}</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-white">{t("enabled")}</Label>
            <Switch checked={verEnabled} onCheckedChange={setVerEnabled} />
          </div>
          {verEnabled && (
            <>
              <div>
                <Label className="text-slate-400">{t("verification_role")}</Label>
                <RoleSelector serverId={serverId} value={verRole} onValueChange={setVerRole} />
              </div>
              <div>
                <Label className="text-slate-400">{t("verification_channel")}</Label>
                <ChannelSelector serverId={serverId} value={verChannel} onValueChange={setVerChannel} />
              </div>
              <div>
                <Label className="text-slate-400">{t("verification_message")}</Label>
                <Input
                  value={verMessage}
                  onChange={(e) => setVerMessage(e.target.value)}
                  className="mt-1 border-slate-700 bg-slate-800 text-white"
                />
              </div>
            </>
          )}
          <Button
            onClick={() => saveSection("ver", "verification", { enabled: verEnabled, roleId: verRole || null, channelId: verChannel || null, message: verMessage })}
            disabled={saving === "ver"}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
          >
            {saving === "ver" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("save")}
          </Button>
        </div>
      </Card>

      {/* Anti-Raid */}
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <div className="mb-4 flex items-center gap-3">
          <Siren className="h-6 w-6 text-red-400" />
          <h2 className="text-xl font-semibold text-white">{t("anti_raid")}</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-white">{t("enabled")}</Label>
            <Switch checked={arEnabled} onCheckedChange={setArEnabled} />
          </div>
          {arEnabled && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-400">{t("join_threshold")}</Label>
                  <Input
                    type="number"
                    min={3}
                    max={50}
                    value={arThreshold}
                    onChange={(e) => setArThreshold(Number(e.target.value))}
                    className="mt-1 border-slate-700 bg-slate-800 text-white"
                  />
                </div>
                <div>
                  <Label className="text-slate-400">{t("join_interval_ms")}</Label>
                  <Input
                    type="number"
                    min={5000}
                    max={60000}
                    step={1000}
                    value={arInterval}
                    onChange={(e) => setArInterval(Number(e.target.value))}
                    className="mt-1 border-slate-700 bg-slate-800 text-white"
                  />
                </div>
              </div>
              <div>
                <Label className="text-slate-400">{t("raid_action")}</Label>
                <select
                  value={arAction}
                  onChange={(e) => setArAction(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
                >
                  <option value="lockdown">Lockdown</option>
                  <option value="kick">Kick</option>
                </select>
              </div>
              <div>
                <Label className="text-slate-400">{t("notify_channel")}</Label>
                <ChannelSelector serverId={serverId} value={arChannel} onValueChange={setArChannel} />
              </div>
            </>
          )}
          <Button
            onClick={() => saveSection("ar", "antiraid", { enabled: arEnabled, joinThreshold: arThreshold, joinInterval: arInterval, action: arAction, notifyChannelId: arChannel || null })}
            disabled={saving === "ar"}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
          >
            {saving === "ar" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("save")}
          </Button>
        </div>
      </Card>
    </div>
  );
}
