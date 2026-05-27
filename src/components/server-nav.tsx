"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";

interface ServerNavProps {
  serverId: string;
}

export function ServerNav({ serverId }: ServerNavProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const links = [
    { href: `/dashboard/${serverId}`, label: t("overview") },
    { href: `/dashboard/${serverId}/welcome`, label: t("welcome") },
    { href: `/dashboard/${serverId}/tickets`, label: t("tickets") },
    { href: `/dashboard/${serverId}/tickets/stats`, label: t("ticket_stats") },
    { href: `/dashboard/${serverId}/logs`, label: t("logs") },
  ];

  return (
    <nav className="flex gap-2 border-b border-border">
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`relative px-4 py-3 text-sm font-medium transition-colors ${
              isActive
                ? "text-white"
                : "text-muted-foreground hover:text-white"
            }`}
          >
            {link.label}
            {isActive && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
