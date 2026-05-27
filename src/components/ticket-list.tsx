"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Eye, Download } from "lucide-react";
import { useState } from "react";

interface Ticket {
  id: string;
  channelId: string;
  openedBy: string;
  closedBy: string | null;
  closedAt: Date | null;
  status: string;
  createdAt: Date;
  guildId?: string;
}

interface TicketListProps {
  tickets: Ticket[];
  serverId?: string;
}

export function TicketList({ tickets, serverId }: TicketListProps) {
  const { t } = useLanguage();
  const [loadingTranscript, setLoadingTranscript] = useState<string | null>(null);

  const handleViewTranscript = async (ticket: Ticket) => {
    const guildId = serverId || ticket.guildId;
    if (!guildId) return;

    setLoadingTranscript(ticket.id);
    try {
      const res = await fetch(`/api/guilds/${guildId}/tickets/${ticket.id}/transcript`);
      if (res.ok) {
        const data = await res.json();
        // Open transcript data in a new tab as JSON
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank");
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      }
    } catch (error) {
      console.error("Failed to fetch transcript:", error);
    } finally {
      setLoadingTranscript(null);
    }
  };

  const handleDownloadTranscript = async (ticket: Ticket) => {
    const guildId = serverId || ticket.guildId;
    if (!guildId) return;

    setLoadingTranscript(ticket.id);
    try {
      const res = await fetch(`/api/guilds/${guildId}/tickets/${ticket.id}/transcript`);
      if (res.ok) {
        const data = await res.json();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `ticket-${ticket.channelId.slice(-4)}-transcript.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      }
    } catch (error) {
      console.error("Failed to download transcript:", error);
    } finally {
      setLoadingTranscript(null);
    }
  };

  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-white">{t("ticket_history")}</CardTitle>
        <CardDescription>
          {tickets.length > 0
            ? `${tickets.length} ${t("tickets").toLowerCase()}`
            : t("no_ticket_data")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {tickets.length === 0 ? (
          <p className="text-slate-400">{t("no_ticket_data")}</p>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800 p-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <p className="font-medium text-white">
                      Ticket #{ticket.channelId.slice(-4)}
                    </p>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        ticket.status === "OPEN"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-slate-600/20 text-slate-400"
                      }`}
                    >
                      {ticket.status === "OPEN" ? t("open_tickets").split(" ")[0] || "Open" : "Closed"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    {t("ticket_opened")}: {ticket.openedBy} &middot;{" "}
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleViewTranscript(ticket)}
                    disabled={loadingTranscript === ticket.id}
                    className="flex items-center gap-1.5 rounded-md border border-slate-600 bg-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-600 disabled:opacity-50"
                    title={t("view_transcript")}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {t("view_transcript")}
                  </button>
                  {ticket.status === "CLOSED" && (
                    <button
                      onClick={() => handleDownloadTranscript(ticket)}
                      disabled={loadingTranscript === ticket.id}
                      className="flex items-center gap-1.5 rounded-md border border-slate-600 bg-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-600 disabled:opacity-50"
                      title={t("download_transcript")}
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
