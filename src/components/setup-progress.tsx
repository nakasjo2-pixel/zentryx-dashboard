"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Circle } from "lucide-react";

interface SetupProgressProps {
  welcomeConfigured: boolean;
  ticketsConfigured: boolean;
  logsConfigured: boolean;
  autoRoleConfigured: boolean;
  embedSenderReady: boolean;
}

export function SetupProgress({
  welcomeConfigured,
  ticketsConfigured,
  logsConfigured,
  autoRoleConfigured,
  embedSenderReady,
}: SetupProgressProps) {
  const { t } = useLanguage();

  const steps = [
    { label: t("welcome_configured"), completed: welcomeConfigured },
    { label: t("tickets_configured"), completed: ticketsConfigured },
    { label: t("logs_configured"), completed: logsConfigured },
    { label: t("auto_role_configured"), completed: autoRoleConfigured },
    { label: t("embed_sender_ready"), completed: embedSenderReady },
  ];

  const completedCount = steps.filter((s) => s.completed).length;
  const totalCount = steps.length;
  const progressPercent = (completedCount / totalCount) * 100;

  return (
    <Card className="border bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">{t("setup_progress")}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {completedCount} {t("setup_progress_desc")} {totalCount}
          </p>
        </div>
        <div className="text-2xl font-bold text-white">{Math.round(progressPercent)}%</div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Checklist */}
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-3">
            {step.completed ? (
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            ) : (
              <Circle className="h-5 w-5 text-muted-foreground" />
            )}
            <span className={`text-sm ${step.completed ? "text-white" : "text-muted-foreground"}`}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
