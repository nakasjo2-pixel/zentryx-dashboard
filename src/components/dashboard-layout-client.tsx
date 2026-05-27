"use client";

import { useState } from "react";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { MobileHeader } from "@/components/mobile-header";
import { Breadcrumb } from "@/components/breadcrumb";
import { BotStatus } from "@/components/bot-status";
import { NotificationBell } from "@/components/notification-bell";
import { QuickActions } from "@/components/quick-actions";

interface DashboardLayoutClientProps {
  guilds: Array<{
    id: string;
    name: string;
    icon: string | null;
  }>;
  children: React.ReactNode;
}

export function DashboardLayoutClient({ guilds, children }: DashboardLayoutClientProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950">
      <DashboardSidebar
        guilds={guilds}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      {/* Mobile header */}
      <MobileHeader onMenuClick={() => setMobileMenuOpen(true)} />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pt-14 md:pt-0 p-4 md:p-8">
        {/* Top bar */}
        <div className="mb-4 flex items-center gap-3">
          <Breadcrumb />
          <div className="ml-auto flex items-center gap-3">
            <BotStatus />
            <NotificationBell />
          </div>
        </div>
        {children}
      </main>

      <QuickActions />
    </div>
  );
}
