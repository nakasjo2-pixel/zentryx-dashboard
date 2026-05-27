import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { WelcomeConfigForm } from "@/components/forms/welcome-config-form";

interface WelcomePageProps {
  params: {
    serverId: string;
  };
}

export default async function WelcomePage({ params }: WelcomePageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  let welcomeConfig = await prisma.welcomeConfig.findUnique({
    where: { guildId: params.serverId },
  });

  if (!welcomeConfig) {
    await prisma.guild.upsert({
      where: { id: params.serverId },
      create: {
        id: params.serverId,
        name: guild.name,
        icon: guild.icon,
      },
      update: {},
    });

    welcomeConfig = await prisma.welcomeConfig.create({
      data: {
        guildId: params.serverId,
      },
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
        <p className="mt-2 text-muted-foreground">Configure welcome messages for new members</p>
      </div>

      <WelcomeConfigForm serverId={params.serverId} initialConfig={welcomeConfig} />
    </div>
  );
}
