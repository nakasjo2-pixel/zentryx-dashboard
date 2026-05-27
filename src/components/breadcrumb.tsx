"use client";

import { usePathname, useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

const pathNames: Record<string, string> = {
  dashboard: "Irányítópult",
  welcome: "Üdvözlő",
  tickets: "Ticketek",
  moderation: "Moderáció",
  leveling: "Szintrendszer",
  giveaways: "Nyereményjátékok",
  community: "Közösség",
  logs: "Logok",
  embeds: "Embedek",
  roles: "Auto Rangok",
  "auto-responder": "Auto Válasz",
  analytics: "Analitika",
  audit: "Audit Napló",
  settings: "Beállítások",
};

export function Breadcrumb() {
  const pathname = usePathname();
  const params = useParams();
  const serverId = params?.serverId as string | undefined;

  const segments = pathname.split("/").filter(Boolean);

  if (segments.length <= 1) return null;

  const crumbs = segments
    .filter((seg) => seg !== serverId)
    .map((seg, i) => {
      const href = "/" + segments.slice(0, segments.indexOf(seg) + 1).join("/");
      const label = pathNames[seg] || seg;
      const isLast = i === segments.filter((s) => s !== serverId).length - 1;

      return { href, label, isLast };
    });

  return (
    <nav className="mb-6 flex items-center gap-2 text-sm text-slate-400">
      <Link href="/dashboard" className="hover:text-white transition-colors">
        <Home className="h-4 w-4" />
      </Link>
      {crumbs.map((crumb) => (
        <span key={crumb.href} className="flex items-center gap-2">
          <ChevronRight className="h-3 w-3" />
          {crumb.isLast ? (
            <span className="text-white font-medium">{crumb.label}</span>
          ) : (
            <Link href={crumb.href} className="hover:text-white transition-colors">
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
