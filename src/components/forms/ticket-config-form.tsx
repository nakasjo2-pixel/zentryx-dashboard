"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CategorySelector } from "@/components/selectors/category-selector";
import { ChannelSelector } from "@/components/selectors/channel-selector";
import { RoleSelector } from "@/components/selectors/role-selector";
import { Loader2, Ticket as TicketIcon, Plus } from "lucide-react";
import { toast } from "sonner";

interface TicketConfig {
  id: string;
  guildId: string;
  enabled: boolean;
  categoryId: string | null;
  panelChannelId: string | null;
  panelMessageId: string | null;
  staffRoleId: string | null;
  panelTitle: string;
  panelDescription: string;
  panelButtonText: string;
}

interface TicketConfigFormProps {
  serverId: string;
  initialConfig: TicketConfig;
}

export function TicketConfigForm({ serverId, initialConfig }: TicketConfigFormProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(initialConfig.enabled);
  const [categoryId, setCategoryId] = useState(initialConfig.categoryId || "");
  const [panelChannelId, setPanelChannelId] = useState(initialConfig.panelChannelId || "");
  const [staffRoleId, setStaffRoleId] = useState(initialConfig.staffRoleId || "");
  const [panelTitle, setPanelTitle] = useState(initialConfig.panelTitle);
  const [panelDescription, setPanelDescription] = useState(initialConfig.panelDescription);
  const [panelButtonText, setPanelButtonText] = useState(initialConfig.panelButtonText);
  const [saving, setSaving] = useState(false);
  const [creatingPanel, setCreatingPanel] = useState(false);

  const handleSave = async () => {
    // Validation
    if (enabled && !categoryId) {
      toast.error(t("error_invalid_channel"));
      return;
    }

    if (enabled && !staffRoleId) {
      toast.error(t("error_invalid_role"));
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`/api/guilds/${serverId}/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          categoryId: enabled ? categoryId : null,
          staffRoleId: enabled ? staffRoleId : null,
          panelTitle,
          panelDescription,
          panelButtonText,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to save");
      }

      toast.success(t("ticket_saved"));
      router.refresh();
    } catch (error) {
      console.error("Error saving ticket config:", error);
      toast.error(t("ticket_error"));
    } finally {
      setSaving(false);
    }
  };

  const handleCreatePanel = async () => {
    if (!panelChannelId) {
      toast.error("Please select a channel for the ticket panel");
      return;
    }

    if (!categoryId) {
      toast.error("Please select a ticket category first");
      return;
    }

    if (!staffRoleId) {
      toast.error("Please select a staff role first");
      return;
    }

    setCreatingPanel(true);

    try {
      const response = await fetch(`/api/guilds/${serverId}/tickets/panel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          panelChannelId,
          categoryId,
          staffRoleId,
          panelTitle,
          panelDescription,
          panelButtonText,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create panel");
      }

      toast.success(t("panel_created"));
      router.refresh();
    } catch (error) {
      console.error("Error creating ticket panel:", error);
      toast.error("Failed to create ticket panel");
    } finally {
      setCreatingPanel(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Config Card */}
      <Card className="border bg-card p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white">{t("ticket_config")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t("ticket_config_desc")}</p>
        </div>

        <div className="space-y-6">
          {/* Enable Toggle */}
          <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4">
            <div>
              <Label htmlFor="enabled" className="text-base font-medium text-white">
                {t("enable_tickets")}
              </Label>
              <p className="mt-1 text-sm text-muted-foreground">{t("enable_tickets_desc")}</p>
            </div>
            <Switch id="enabled" checked={enabled} onCheckedChange={setEnabled} />
          </div>

          {/* Category Selector */}
          <div className="space-y-2">
            <Label htmlFor="category" className="text-white">
              {t("ticket_category")}
            </Label>
            <CategorySelector
              serverId={serverId}
              value={categoryId}
              onValueChange={setCategoryId}
              disabled={!enabled}
            />
            <p className="text-xs text-muted-foreground">
              New ticket channels will be created in this category
            </p>
          </div>

          {/* Staff Role Selector */}
          <div className="space-y-2">
            <Label htmlFor="staffRole" className="text-white">
              {t("staff_role")}
            </Label>
            <RoleSelector
              serverId={serverId}
              value={staffRoleId}
              onValueChange={setStaffRoleId}
              disabled={!enabled}
            />
            <p className="text-xs text-muted-foreground">
              This role will have access to all tickets
            </p>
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
                <TicketIcon className="mr-2 h-4 w-4" />
                {t("save_config")}
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Panel Configuration Card */}
      <Card className="border bg-card p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white">Ticket Panel</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Create a message with a button that users can click to open tickets
          </p>
        </div>

        <div className="space-y-6">
          {/* Panel Channel Selector */}
          <div className="space-y-2">
            <Label htmlFor="panelChannel" className="text-white">
              {t("panel_channel")}
            </Label>
            <ChannelSelector
              serverId={serverId}
              value={panelChannelId}
              onValueChange={setPanelChannelId}
              disabled={!enabled}
              filterType="text"
            />
            <p className="text-xs text-muted-foreground">
              The ticket panel will be posted in this channel
            </p>
          </div>

          {/* Panel Title */}
          <div className="space-y-2">
            <Label htmlFor="panelTitle" className="text-white">
              {t("panel_title")}
            </Label>
            <Input
              id="panelTitle"
              value={panelTitle}
              onChange={(e) => setPanelTitle(e.target.value)}
              placeholder={t("panel_title_placeholder")}
              disabled={!enabled}
              maxLength={256}
            />
          </div>

          {/* Panel Description */}
          <div className="space-y-2">
            <Label htmlFor="panelDescription" className="text-white">
              {t("panel_description")}
            </Label>
            <Textarea
              id="panelDescription"
              value={panelDescription}
              onChange={(e) => setPanelDescription(e.target.value)}
              placeholder={t("panel_description_placeholder")}
              rows={4}
              disabled={!enabled}
              maxLength={2000}
            />
          </div>

          {/* Panel Button Text */}
          <div className="space-y-2">
            <Label htmlFor="panelButtonText" className="text-white">
              {t("panel_button_text")}
            </Label>
            <Input
              id="panelButtonText"
              value={panelButtonText}
              onChange={(e) => setPanelButtonText(e.target.value)}
              placeholder={t("panel_button_text_placeholder")}
              disabled={!enabled}
              maxLength={80}
            />
          </div>

          {/* Create Panel Button */}
          <Button
            onClick={handleCreatePanel}
            disabled={creatingPanel || !enabled || !panelChannelId}
            variant="default"
            className="w-full"
          >
            {creatingPanel ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t("creating_panel")}
              </>
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" />
                {initialConfig.panelMessageId ? t("update_panel") : t("create_panel")}
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Preview Card */}
      <Card className="border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-white">{t("preview")}</h3>
        <div className="space-y-4 rounded-lg border border-slate-700 bg-slate-900/50 p-6">
          <div className="space-y-2">
            <h4 className="text-xl font-bold text-white">{panelTitle}</h4>
            <p className="whitespace-pre-wrap text-sm text-slate-300">{panelDescription}</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white">
            <TicketIcon className="h-4 w-4" />
            {panelButtonText}
          </div>
        </div>
      </Card>
    </div>
  );
}
