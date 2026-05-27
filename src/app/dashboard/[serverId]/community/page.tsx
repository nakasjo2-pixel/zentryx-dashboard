import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { CommunitySettings } from "@/components/forms/community-settings";

interface CommunityPageProps {
  params: {
    serverId: string;
  };
}

export default async function CommunityPage({ params }: CommunityPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  const [suggestionConfig, birthdayConfig, tempVoiceConfig, verificationConfig, antiRaidConfig] =
    await Promise.all([
      prisma.suggestionConfig.findUnique({ where: { guildId: params.serverId } }),
      prisma.birthdayConfig.findUnique({ where: { guildId: params.serverId } }),
      prisma.tempVoiceConfig.findUnique({ where: { guildId: params.serverId } }),
      prisma.verificationConfig.findUnique({ where: { guildId: params.serverId } }),
      prisma.antiRaidConfig.findUnique({ where: { guildId: params.serverId } }),
    ]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
      </div>


      <div className="mt-8">
        <CommunitySettings
          serverId={params.serverId}
          suggestionConfig={suggestionConfig}
          birthdayConfig={birthdayConfig}
          tempVoiceConfig={tempVoiceConfig}
          verificationConfig={verificationConfig}
          antiRaidConfig={antiRaidConfig}
        />
      </div>
    </div>
  );
}
