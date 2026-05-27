"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RoleSelector } from "@/components/selectors/role-selector";
import { Loader2, UserPlus, X } from "lucide-react";
import { toast } from "sonner";

interface AutoRoleConfig {
  id: string;
  guildId: string;
  enabled: boolean;
  roleIds: string[];
}

interface AutoRoleConfigFormProps {
  serverId: string;
  initialConfig: AutoRoleConfig;
}

export function AutoRoleConfigForm({ serverId, initialConfig }: AutoRoleConfigFormProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(initialConfig.enabled);
  const [roleIds, setRoleIds] = useState<string[]>(initialConfig.roleIds);
  const [currentRoleId, setCurrentRoleId] = useState("");
  const [saving, setSaving] = useState(false);

  const handleAddRole = () => {
    if (!currentRoleId) {
      toast.error(t("error_invalid_role"));
      return;
    }

    if (roleIds.includes(currentRoleId)) {
      toast.error("This role is already added");
      return;
    }

    setRoleIds([...roleIds, currentRoleId]);
    setCurrentRoleId("");
  };

  const handleRemoveRole = (roleId: string) => {
    setRoleIds(roleIds.filter((id) => id !== roleId));
  };

  const handleSave = async () => {
    if (enabled && roleIds.length === 0) {
      toast.error("Please add at least one role");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`/api/guilds/${serverId}/autoroles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          roleIds: enabled ? roleIds : [],
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to save");
      }

      toast.success(t("autorole_saved"));
      router.refresh();
    } catch (error) {
      console.error("Error saving auto role config:", error);
      toast.error(t("autorole_error"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="border bg-card p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">{t("autorole_config")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t("autorole_config_desc")}</p>
      </div>

      <div className="space-y-6">
        {/* Enable Toggle */}
        <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4">
          <div>
            <Label htmlFor="enabled" className="text-base font-medium text-white">
              {t("enable_autorole")}
            </Label>
            <p className="mt-1 text-sm text-muted-foreground">{t("enable_autorole_desc")}</p>
          </div>
          <Switch id="enabled" checked={enabled} onCheckedChange={setEnabled} />
        </div>

        {/* Role Selection */}
        <div className="space-y-2">
          <Label htmlFor="role" className="text-white">
            {t("select_roles")}
          </Label>
          <div className="flex gap-2">
            <div className="flex-1">
              <RoleSelector
                serverId={serverId}
                value={currentRoleId}
                onValueChange={setCurrentRoleId}
                disabled={!enabled}
              />
            </div>
            <Button
              onClick={handleAddRole}
              disabled={!enabled || !currentRoleId}
              variant="secondary"
              type="button"
            >
              <UserPlus className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">These roles will be assigned to new members</p>
        </div>

        {/* Selected Roles List */}
        {roleIds.length > 0 && (
          <div className="space-y-2">
            <Label className="text-white">{t("selected_roles")}</Label>
            <div className="space-y-2 rounded-lg border border-border bg-secondary/20 p-4">
              {roleIds.map((roleId) => (
                <div
                  key={roleId}
                  className="flex items-center justify-between rounded-md bg-secondary/50 p-3"
                >
                  <span className="text-sm text-white">Role ID: {roleId}</span>
                  <Button
                    onClick={() => handleRemoveRole(roleId)}
                    disabled={!enabled}
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Save Button */}
        <Button onClick={handleSave} disabled={saving || !enabled} className="w-full">
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("saving")}
            </>
          ) : (
            <>
              <UserPlus className="mr-2 h-4 w-4" />
              {t("save_config")}
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
