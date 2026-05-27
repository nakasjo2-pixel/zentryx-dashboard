"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { BotInviteButton } from "@/components/bot-invite-button";
import { Activity } from "lucide-react";

interface BotNotConnectedProps {
  guild: {
    id: string;
    name: string;
    icon: string | null;
  };
  inviteUrl: string;
}

export function BotNotConnected({ guild, inviteUrl }: BotNotConnectedProps) {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto max-w-5xl">
      <Card className="border bg-card p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
          <Activity className="h-8 w-8 text-destructive" />
        </div>
        <h2 className="mb-2 text-xl font-semibold text-white">{t("bot_not_connected")}</h2>
        <p className="mb-6 text-muted-foreground">{t("bot_not_connected_desc")}</p>
        <BotInviteButton inviteUrl={inviteUrl} />
      </Card>
    </div>
  );
}
