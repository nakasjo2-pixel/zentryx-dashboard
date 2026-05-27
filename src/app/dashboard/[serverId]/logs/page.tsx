import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { LogConfigForm } from "@/components/forms/log-config-form";

interface LogsPageProps {
  params: {
    serverId: string;
  };
}

export default async function LogsPage({ params }: LogsPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  let logConfig = await prisma.logConfig.findUnique({
    where: { guildId: params.serverId },
  });

  if (!logConfig) {
    await prisma.guild.upsert({
      where: { id: params.serverId },
      create: {
        id: params.serverId,
        name: guild.name,
        icon: guild.icon,
      },
      update: {},
    });

    logConfig = await prisma.logConfig.create({
      data: {
        guildId: params.serverId,
      },
    });
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
      </div>


      <div className="mt-8">
        <LogConfigForm serverId={params.serverId} initialConfig={logConfig} />
      </div>
    </div>
  );
}
