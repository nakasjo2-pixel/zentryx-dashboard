"use client";

import { useLanguage } from "@/contexts/language-context";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";

interface BotInviteButtonProps {
  inviteUrl: string;
}

export function BotInviteButton({ inviteUrl }: BotInviteButtonProps) {
  const { t } = useLanguage();

  return (
    <Button
      onClick={() => {
        window.open(inviteUrl, "_blank", "width=500,height=800");
      }}
      className="bg-[#5865F2] hover:bg-[#4752C4]"
    >
      <Bot className="mr-2 h-5 w-5" />
      {t("invite_bot")}
    </Button>
  );
}
