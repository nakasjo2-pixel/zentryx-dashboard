"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { ScrollText } from "lucide-react";

interface AuditEntry {
  id: string;
  guildId: string;
  userId: string;
  action: string;
  details: string | null;
  createdAt: Date | string;
}

interface AuditLogProps {
  entries: AuditEntry[];
}

export function AuditLog({ entries }: AuditLogProps) {
  const { t } = useLanguage();

  if (entries.length === 0) {
    return (
      <Card className="border-slate-800 bg-slate-900/50 p-6">
        <div className="flex items-center gap-3 mb-4">
          <ScrollText className="h-6 w-6 text-blue-400" />
          <h2 className="text-xl font-semibold text-white">{t("audit_log")}</h2>
        </div>
        <p className="text-slate-400">{t("no_audit_entries")}</p>
      </Card>
    );
  }

  return (
    <Card className="border-slate-800 bg-slate-900/50 p-6">
      <div className="flex items-center gap-3 mb-4">
        <ScrollText className="h-6 w-6 text-blue-400" />
        <h2 className="text-xl font-semibold text-white">{t("audit_log")} ({entries.length})</h2>
      </div>

      <div className="space-y-2">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/50 p-3"
          >
            <div>
              <p className="text-sm font-medium text-white">{entry.action}</p>
              {entry.details && (
                <p className="text-xs text-slate-400 mt-0.5">{entry.details}</p>
              )}
            </div>
            <div className="text-right text-xs text-slate-500">
              <p>{entry.userId}</p>
              <p>{new Date(entry.createdAt).toLocaleString("hu-HU")}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
