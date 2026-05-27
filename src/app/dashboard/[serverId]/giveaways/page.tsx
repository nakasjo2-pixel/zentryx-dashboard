import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { GiveawayList } from "@/components/giveaway-list";

interface GiveawaysPageProps {
  params: {
    serverId: string;
  };
}

export default async function GiveawaysPage({ params }: GiveawaysPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  const giveaways = await prisma.giveaway.findMany({
    where: { guildId: params.serverId },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
      </div>


      <div className="mt-8">
        <GiveawayList giveaways={giveaways} />
      </div>
    </div>
  );
}
