"use client";

import { signIn } from "next-auth/react";
import { useLanguage } from "@/contexts/language-context";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import { cn } from "@/lib/utils";

interface SignInButtonProps {
  className?: string;
}

export function SignInButton({ className }: SignInButtonProps) {
  const { t } = useLanguage();

  return (
    <Button
      size="lg"
      onClick={() => signIn("discord", { callbackUrl: "/dashboard" })}
      className={cn(
        "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700",
        className
      )}
    >
      <LogIn className="mr-2 h-5 w-5" />
      {t("get_started")}
    </Button>
  );
}
