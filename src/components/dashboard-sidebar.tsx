"use client";

import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  LogOut,
  LayoutDashboard,
  MessageSquare,
  Ticket,
  FileText,
  Mail,
  Shield,
  Settings,
  ChevronDown,
  X,
  TrendingUp,
  Gift,
  Swords,
  Users,
  ScrollText,
  BarChart3,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Search } from "lucide-react";

interface DashboardSidebarProps {
  guilds?: Array<{
    id: string;
    name: string;
    icon: string | null;
  }>;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function DashboardSidebar({ guilds = [], mobileOpen = false, onMobileClose }: DashboardSidebarProps) {
  const { data: session } = useSession();
  const { t } = useLanguage();
  const pathname = usePathname();
  const params = useParams();
  const serverId = params?.serverId as string | undefined;
  const [serverDropdownOpen, setServerDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Close mobile sidebar on route change
  useEffect(() => {
    if (mobileOpen && onMobileClose) {
      onMobileClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const currentGuild = guilds.find((g) => g.id === serverId);

  const menuItems = serverId
    ? [
        { icon: LayoutDashboard, label: t("dashboard"), href: `/dashboard/${serverId}` },
        { icon: MessageSquare, label: t("welcome"), href: `/dashboard/${serverId}/welcome` },
        { icon: Ticket, label: t("tickets"), href: `/dashboard/${serverId}/tickets` },
        { icon: Swords, label: t("moderation"), href: `/dashboard/${serverId}/moderation` },
        { icon: TrendingUp, label: t("leveling"), href: `/dashboard/${serverId}/leveling` },
        { icon: Gift, label: t("giveaways"), href: `/dashboard/${serverId}/giveaways` },
        { icon: Users, label: t("community"), href: `/dashboard/${serverId}/community` },
        { icon: FileText, label: t("logs"), href: `/dashboard/${serverId}/logs` },
        { icon: Mail, label: t("embeds"), href: `/dashboard/${serverId}/embeds` },
        { icon: Shield, label: t("auto_roles"), href: `/dashboard/${serverId}/roles` },
        { icon: MessageSquare, label: "Auto Válasz", href: `/dashboard/${serverId}/auto-responder` },
        { icon: BarChart3, label: t("analytics"), href: `/dashboard/${serverId}/analytics` },
        { icon: ScrollText, label: t("audit_log"), href: `/dashboard/${serverId}/audit` },
        { icon: Settings, label: t("settings"), href: `/dashboard/${serverId}/settings` },
      ]
    : [{ icon: LayoutDashboard, label: t("dashboard"), href: "/dashboard" }];

  const sidebarContent = (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-800 bg-slate-900">
      {/* Logo */}
      <div className="flex h-16 flex-shrink-0 items-center gap-3 border-b border-slate-800 px-6">
        <Image src="/logo.png" alt="Zentryx" width={48} height={48} className="h-12 w-12 rounded-xl" />
        <div>
          <h1 className="text-lg font-bold text-white">Zentryx</h1>
          <p className="text-xs text-slate-400">{t("dashboard")}</p>
        </div>
      </div>

      {/* Server Selector */}
      {serverId && currentGuild && (
        <div className="flex-shrink-0 border-b border-slate-800 p-4">
          <button
            onClick={() => setServerDropdownOpen(!serverDropdownOpen)}
            className="flex w-full items-center gap-3 rounded-xl bg-slate-800/50 p-3 transition-colors hover:bg-slate-800"
          >
            {currentGuild.icon ? (
              <img
                src={`https://cdn.discordapp.com/icons/${currentGuild.id}/${currentGuild.icon}.png`}
                alt={currentGuild.name}
                className="h-10 w-10 rounded-lg"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700 text-sm font-bold text-white" suppressHydrationWarning>
                {[...currentGuild.name][0] || "?"}
              </div>
            )}
            <div className="flex-1 overflow-hidden text-left">
              <p className="truncate text-sm font-medium text-white">{currentGuild.name}</p>
              <p className="text-xs text-slate-400">{t("server_settings")}</p>
            </div>
            <ChevronDown
              className={`h-4 w-4 text-slate-400 transition-transform ${
                serverDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {serverDropdownOpen && (
            <div className="mt-2 space-y-1 rounded-xl border border-slate-800 bg-slate-800/50 p-2">
              {guilds.map((guild) => (
                <Link
                  key={guild.id}
                  href={`/dashboard/${guild.id}`}
                  onClick={() => setServerDropdownOpen(false)}
                >
                  <div className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-slate-700">
                    {guild.icon ? (
                      <img
                        src={`https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png`}
                        alt={guild.name}
                        className="h-8 w-8 rounded-lg"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700 text-xs font-bold text-white" suppressHydrationWarning>
                        {[...guild.name][0] || "?"}
                      </div>
                    )}
                    <span className="truncate text-sm text-white">{guild.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Search */}
      {serverId && (
        <div className="flex-shrink-0 px-4 pt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Keresés..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg bg-slate-800/50 border border-slate-700 pl-9 pr-3 py-2 text-sm text-white placeholder-slate-400 focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {menuItems.filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase())).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.href} href={item.href}>
              <button
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-white shadow-lg shadow-purple-500/20"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </button>
            </Link>
          );
        })}

      </nav>

      {/* User Profile */}
      <div className="flex-shrink-0 border-t border-slate-800 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-slate-800/50 p-3">
          {session?.user?.image && (
            <img
              src={session.user.image}
              alt="Avatar"
              className="h-10 w-10 rounded-full ring-2 ring-purple-500/20"
            />
          )}
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-white">{session?.user?.name}</p>
            <p className="text-xs text-slate-400">{t("administrator")}</p>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="h-10 w-full justify-start rounded-xl px-3 text-slate-400 hover:bg-slate-800/50 hover:text-white"
          onClick={() => signOut({ callbackUrl: "/" })}
        >
          <LogOut className="mr-2 h-4 w-4" />
          {t("logout")}
        </Button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar - always visible on md+ */}
      <div className="hidden md:flex h-screen">
        {sidebarContent}
      </div>

      {/* Mobile sidebar - slide-in overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          {/* Sidebar panel */}
          <div className="absolute inset-y-0 left-0 flex w-72 animate-slide-in-from-left">
            {sidebarContent}
          </div>
          {/* Close button */}
          <button
            onClick={onMobileClose}
            className="absolute top-4 left-[296px] flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
