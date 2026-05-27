import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { LevelConfigForm } from "@/components/forms/level-config-form";
import { Leaderboard } from "@/components/leaderboard";

interface LevelingPageProps {
  params: {
    serverId: string;
  };
}

export default async function LevelingPage({ params }: LevelingPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  const levelConfig = await prisma.levelConfig.findUnique({
    where: { guildId: params.serverId },
  });

  const leaderboard = await prisma.userLevel.findMany({
    where: { guildId: params.serverId },
    orderBy: [{ level: "desc" }, { xp: "desc" }],
    take: 25,
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
      </div>


      <div className="mt-8 space-y-8">
        <LevelConfigForm serverId={params.serverId} initialConfig={levelConfig} />
        <Leaderboard entries={leaderboard} />
      </div>
    </div>
  );
}
