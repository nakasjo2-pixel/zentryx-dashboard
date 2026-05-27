import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { SettingsForm } from "@/components/forms/settings-form";
import { Billing } from "@/components/billing";

interface SettingsPageProps {
  params: {
    serverId: string;
  };
}

export default async function SettingsPage({ params }: SettingsPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  const dbGuild = await prisma.guild.upsert({
    where: { id: params.serverId },
    create: {
      id: params.serverId,
      name: guild.name,
      icon: guild.icon,
      locale: "hu",
    },
    update: {
      name: guild.name,
      icon: guild.icon,
    },
  });

  const subscription = await prisma.subscription.findUnique({
    where: { guildId: params.serverId },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
        <p className="mt-2 text-muted-foreground">Szerver beállítások</p>
      </div>

      <SettingsForm
        serverId={params.serverId}
        guildName={guild.name}
        initialLocale={dbGuild.locale as "en" | "hu"}
      />

      <Billing
        serverId={params.serverId}
        currentPlan={subscription?.plan || "free"}
        status={subscription?.status || "active"}
        currentPeriodEnd={subscription?.currentPeriodEnd?.toISOString() || null}
      />
    </div>
  );
}
