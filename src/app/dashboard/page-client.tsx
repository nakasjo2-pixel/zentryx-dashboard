"use client";

import { useLanguage } from "@/contexts/language-context";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Server } from "lucide-react";

interface Guild {
  id: string;
  name: string;
  icon: string | null;
  owner: boolean;
  permissions: string;
}

interface DashboardPageClientProps {
  guilds: Guild[];
}

export function DashboardPageClient({ guilds }: DashboardPageClientProps) {
  const { t } = useLanguage();

  if (guilds.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Server className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="mb-2 text-xl font-semibold text-white">{t("no_servers")}</h2>
          <p className="text-muted-foreground">{t("no_servers_desc")}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{t("select_server")}</h1>
        <p className="mt-2 text-muted-foreground">{t("select_server_desc")}</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {guilds.map((guild) => (
          <Link key={guild.id} href={`/dashboard/${guild.id}`}>
            <Card className="group cursor-pointer border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
              <div className="flex items-start gap-4">
                {guild.icon ? (
                  <img
                    src={`https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png?size=128`}
                    alt={guild.name}
                    className="h-16 w-16 rounded-xl ring-2 ring-border"
                  />
                ) : (
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 text-2xl font-bold text-white ring-2 ring-border"
                    suppressHydrationWarning
                  >
                    {[...guild.name][0] || "?"}
                  </div>
                )}

                <div className="flex-1 overflow-hidden">
                  <h3 className="mb-1 truncate text-lg font-semibold text-white group-hover:text-primary">
                    {guild.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {guild.owner ? t("administrator") : t("manage_server")}
                  </p>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="mt-4 w-full justify-between group-hover:text-primary"
              >
                {t("manage_server")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
