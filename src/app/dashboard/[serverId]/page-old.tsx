import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission, getBotInviteUrl } from "@/lib/discord";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BotInviteButton } from "@/components/bot-invite-button";
import { ServerNav } from "@/components/server-nav";

interface ServerPageProps {
  params: {
    serverId: string;
  };
}

export default async function ServerPage({ params }: ServerPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  const guildConfig = await prisma.guild.findUnique({
    where: { id: params.serverId },
  });

  const botInviteUrl = getBotInviteUrl(
    process.env.DISCORD_CLIENT_ID!,
    params.serverId
  );

  if (!guildConfig) {
    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
        </div>

        <Card className="border-slate-800 bg-slate-900">
          <CardHeader>
            <CardTitle className="text-white">Bot nincs a szerveren</CardTitle>
            <CardDescription>
              Először add hozzá a botot a szerverhez a funkciók használatához.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BotInviteButton inviteUrl={botInviteUrl} />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
        <p className="mt-2 text-slate-400">Kezeld a szerver funkcióit</p>
      </div>

      <ServerNav serverId={params.serverId} />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card className="border-slate-800 bg-slate-900">
          <CardHeader>
            <CardTitle className="text-white">Welcome üzenetek</CardTitle>
            <CardDescription>
              Állítsd be az üdvözlő üzenetet új tagoknak
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-slate-800 bg-slate-900">
          <CardHeader>
            <CardTitle className="text-white">Ticket rendszer</CardTitle>
            <CardDescription>
              Support ticketek kezelése
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-slate-800 bg-slate-900">
          <CardHeader>
            <CardTitle className="text-white">Log csatorna</CardTitle>
            <CardDescription>
              Események naplózása
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
