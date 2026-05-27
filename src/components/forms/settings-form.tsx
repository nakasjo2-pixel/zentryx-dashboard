"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Loader2, Settings, Trash2, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

interface SettingsFormProps {
  serverId: string;
  guildName: string;
  initialLocale: "en" | "hu";
}

export function SettingsForm({ serverId, guildName, initialLocale }: SettingsFormProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [locale, setLocale] = useState<"en" | "hu">(initialLocale);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSave = async () => {
    setSaving(true);

    try {
      const response = await fetch(`/api/guilds/${serverId}/settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to save");
      }

      toast.success(t("settings_saved"));
      router.refresh();
    } catch (error) {
      console.error("Error saving settings:", error);
      toast.error(t("settings_error"));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      const response = await fetch(`/api/guilds/${serverId}/settings`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to delete");
      }

      toast.success(t("success_deleted"));
      router.push("/dashboard");
    } catch (error) {
      console.error("Error deleting server data:", error);
      toast.error(t("settings_error"));
    } finally {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* General Settings */}
      <Card className="border bg-card p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white">{t("settings_title")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t("settings_desc")}</p>
        </div>

        <div className="space-y-6">
          {/* Server Name (read-only) */}
          <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4">
            <div>
              <Label className="text-base font-medium text-white">
                Server Name
              </Label>
              <p className="mt-1 text-sm text-muted-foreground">
                Managed by Discord - cannot be changed here
              </p>
            </div>
            <span className="text-sm font-medium text-white">{guildName}</span>
          </div>

          {/* Locale Selector */}
          <div className="space-y-2">
            <Label htmlFor="locale" className="text-white">
              {t("server_locale")}
            </Label>
            <p className="text-sm text-muted-foreground">{t("server_locale_desc")}</p>
            <select
              id="locale"
              value={locale}
              onChange={(e) => setLocale(e.target.value as "en" | "hu")}
              className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-white ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="en">English</option>
              <option value="hu">Magyar</option>
            </select>
          </div>

          {/* Save Button */}
          <div className="flex">
            <Button onClick={handleSave} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("saving")}
                </>
              ) : (
                <>
                  <Settings className="mr-2 h-4 w-4" />
                  {t("save_config")}
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="border border-red-500/30 bg-card p-6">
        <div className="mb-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-red-400">
            <AlertTriangle className="h-5 w-5" />
            {t("danger_zone")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">{t("danger_zone_desc")}</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-red-500/20 bg-red-500/5 p-4">
            <div>
              <Label className="text-base font-medium text-white">
                {t("delete_server_data")}
              </Label>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("delete_server_data_desc")}
              </p>
            </div>

            {!showDeleteConfirm ? (
              <Button
                variant="destructive"
                onClick={() => setShowDeleteConfirm(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                {t("delete")}
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={deleting}
                >
                  {t("cancel")}
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t("delete")}
                    </>
                  ) : (
                    <>
                      <Trash2 className="mr-2 h-4 w-4" />
                      {t("delete_confirm")}
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
