"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

interface Warning {
  id: string;
  guildId: string;
  userId: string;
  reason: string;
  issuedBy: string;
  createdAt: Date | string;
}

interface WarningListProps {
  warnings: Warning[];
}

export function WarningList({ warnings }: WarningListProps) {
  const { t } = useLanguage();

  if (warnings.length === 0) {
    return (
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="h-6 w-6 text-yellow-400" />
          <h2 className="text-xl font-semibold text-white">{t("warnings")}</h2>
        </div>
        <p className="text-slate-400">{t("no_warnings")}</p>
      </Card>
    );
  }

  return (
    <Card className="border-slate-800 bg-slate-900/50 p-6">
      <div className="flex items-center gap-3 mb-4">
        <AlertTriangle className="h-6 w-6 text-yellow-400" />
        <h2 className="text-xl font-semibold text-white">{t("warnings")} ({warnings.length})</h2>
      </div>

      <div className="space-y-3">
        {warnings.map((warning) => (
          <div
            key={warning.id}
            className="rounded-lg border border-slate-700 bg-slate-800/50 p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white font-medium">
                  User: <span className="text-slate-300">{warning.userId}</span>
                </p>
                <p className="text-sm text-slate-400 mt-1">{warning.reason}</p>
              </div>
              <div className="text-right text-xs text-slate-500">
                <p>By: {warning.issuedBy}</p>
                <p>{new Date(warning.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
