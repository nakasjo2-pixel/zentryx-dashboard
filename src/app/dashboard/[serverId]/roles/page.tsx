import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { AutoRoleConfigForm } from "@/components/forms/autorole-config-form";

interface RolesPageProps {
  params: {
    serverId: string;
  };
}

export default async function RolesPage({ params }: RolesPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  let autoRoleConfig = await prisma.autoRoleConfig.findUnique({
    where: { guildId: params.serverId },
  });

  if (!autoRoleConfig) {
    await prisma.guild.upsert({
      where: { id: params.serverId },
      create: {
        id: params.serverId,
        name: guild.name,
        icon: guild.icon,
      },
      update: {},
    });

    autoRoleConfig = await prisma.autoRoleConfig.create({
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
        <AutoRoleConfigForm serverId={params.serverId} initialConfig={autoRoleConfig} />
      </div>
    </div>
  );
}
