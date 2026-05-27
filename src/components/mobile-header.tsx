"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import { usePathname, useParams } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";

interface MobileHeaderProps {
  onMenuClick: () => void;
}

export function MobileHeader({ onMenuClick }: MobileHeaderProps) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const params = useParams();
  const serverId = params?.serverId as string | undefined;

  const getPageTitle = (): string => {
    if (!serverId) return t("dashboard");

    if (pathname?.endsWith("/welcome")) return t("welcome");
    if (pathname?.endsWith("/tickets")) return t("tickets");
    if (pathname?.endsWith("/logs")) return t("logs");
    if (pathname?.endsWith("/embeds")) return t("embeds");
    if (pathname?.endsWith("/roles")) return t("auto_roles");
    return t("dashboard");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-14 items-center justify-between border-b border-slate-800 bg-slate-900 px-4 md:hidden">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500">
          <Image src="/logo.png" alt="Zentryx" width={24} height={24} className="rounded" />
        </div>
        <span className="text-sm font-semibold text-white">{getPageTitle()}</span>
      </div>

      {/* Hamburger */}
      <button
        onClick={onMenuClick}
        className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
    </header>
  );
}
