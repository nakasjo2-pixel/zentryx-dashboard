import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission, getBotInviteUrl } from "@/lib/discord";
import { BotNotConnected } from "@/components/bot-not-connected";
import { ServerDashboard } from "@/components/server-dashboard";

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

  let guildConfig = await prisma.guild.findUnique({
    where: { id: params.serverId },
    include: {
      welcomeConfig: true,
      ticketConfig: true,
      logConfig: true,
      autoRoleConfig: true,
    },
  });

  const botInviteUrl = getBotInviteUrl(process.env.DISCORD_CLIENT_ID!, params.serverId);

  if (!guildConfig) {
    const botGuildRes = await fetch(`https://discord.com/api/v10/guilds/${params.serverId}`, {
      headers: {
        Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
      },
      cache: "no-store",
    });

    if (!botGuildRes.ok) {
      return <BotNotConnected guild={guild} inviteUrl={botInviteUrl} />;
    }

    guildConfig = await prisma.guild.create({
      data: {
        id: params.serverId,
        name: guild.name,
        icon: guild.icon,
      },
      include: {
        welcomeConfig: true,
        ticketConfig: true,
        logConfig: true,
        autoRoleConfig: true,
      },
    });
  }

  const activeTickets = await prisma.ticket.count({
    where: { guildId: params.serverId, status: "OPEN" },
  });

  // Fetch recent tickets for activity feed
  const recentTickets = await prisma.ticket.findMany({
    where: { guildId: params.serverId },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const activities = recentTickets.map((ticket) => {
    const isClosed = ticket.status === "CLOSED" && ticket.closedAt;
    return {
      id: ticket.id,
      type: (isClosed ? "ticket_closed" : "ticket_opened") as "ticket_opened" | "ticket_closed",
      userId: isClosed ? (ticket.closedBy || undefined) : ticket.openedBy,
      timestamp: (isClosed ? ticket.closedAt! : ticket.createdAt).toISOString(),
    };
  });

  const featuresEnabled = [
    guildConfig.welcomeConfig?.enabled,
    guildConfig.ticketConfig?.enabled,
    guildConfig.logConfig?.enabled,
    guildConfig.autoRoleConfig?.enabled,
  ].filter(Boolean).length;

  // Fetch member count from bot API
  let memberCount: number | null = null;
  try {
    const botApiUrl = process.env.BOT_API_URL || "http://localhost:3001";
    const res = await fetch(`${botApiUrl}/guilds/${params.serverId}/members`, {
      headers: {
        Authorization: `Bearer ${process.env.BOT_API_SECRET}`,
      },
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = await res.json();
      memberCount = data.memberCount;
    }
  } catch {
    // Bot API unreachable, memberCount stays null
  }

  return (
    <div className="space-y-6">
      <ServerDashboard
        serverId={params.serverId}
        activeTickets={activeTickets}
        featuresEnabled={featuresEnabled}
        memberCount={memberCount}
        activities={activities}
        setupProgress={{
          welcomeConfigured: !!guildConfig.welcomeConfig?.enabled,
          ticketsConfigured: !!guildConfig.ticketConfig?.enabled,
          logsConfigured: !!guildConfig.logConfig?.enabled,
          autoRoleConfigured: !!guildConfig.autoRoleConfig?.enabled,
        }}
        featureStatus={{
          welcome: !!guildConfig.welcomeConfig?.enabled,
          ticket: !!guildConfig.ticketConfig?.enabled,
          log: !!guildConfig.logConfig?.enabled,
          autoRole: !!guildConfig.autoRoleConfig?.enabled,
        }}
      />
    </div>
  );
}
