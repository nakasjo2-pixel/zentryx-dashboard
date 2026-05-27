import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { ModerationConfigForm } from "@/components/forms/moderation-config-form";
import { WarningList } from "@/components/warning-list";

interface ModerationPageProps {
  params: {
    serverId: string;
  };
}

export default async function ModerationPage({ params }: ModerationPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  const modConfig = await prisma.moderationConfig.findUnique({
    where: { guildId: params.serverId },
  });

  const warnings = await prisma.warning.findMany({
    where: { guildId: params.serverId },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
      </div>


      <div className="mt-8 space-y-8">
        <ModerationConfigForm serverId={params.serverId} initialConfig={modConfig} />
        <WarningList warnings={warnings} />
      </div>
    </div>
  );
}
