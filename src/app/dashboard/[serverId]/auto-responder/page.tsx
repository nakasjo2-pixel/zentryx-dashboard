import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { AutoResponderList } from "@/components/auto-responder-list";

interface AutoResponderPageProps {
  params: {
    serverId: string;
  };
}

export default async function AutoResponderPage({ params }: AutoResponderPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  const responders = await prisma.autoResponder.findMany({
    where: { guildId: params.serverId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
        <p className="text-slate-400 mt-2">
          Automatikus válaszok beállítása trigger szavakra
        </p>
      </div>

      <div className="mt-8">
        <AutoResponderList responders={responders} serverId={params.serverId} />
      </div>
    </div>
  );
}
