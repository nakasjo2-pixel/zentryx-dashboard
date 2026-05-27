import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { TicketStats } from "@/components/ticket-stats";

interface TicketStatsPageProps {
  params: {
    serverId: string;
  };
}

export default async function TicketStatsPage({ params }: TicketStatsPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  // Total tickets ever opened
  const totalTickets = await prisma.ticket.count({
    where: { guildId: params.serverId },
  });

  // Currently open tickets
  const openTickets = await prisma.ticket.count({
    where: { guildId: params.serverId, status: "OPEN" },
  });

  // Average resolution time (for closed tickets)
  const closedTickets = await prisma.ticket.findMany({
    where: {
      guildId: params.serverId,
      status: "CLOSED",
      closedAt: { not: null },
    },
    select: { createdAt: true, closedAt: true },
  });

  let avgResolutionMs = 0;
  if (closedTickets.length > 0) {
    const totalMs = closedTickets.reduce((sum, ticket) => {
      return sum + (ticket.closedAt!.getTime() - ticket.createdAt.getTime());
    }, 0);
    avgResolutionMs = totalMs / closedTickets.length;
  }

  // Tickets opened today
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const closedToday = await prisma.ticket.count({
    where: {
      guildId: params.serverId,
      status: "CLOSED",
      closedAt: { gte: today },
    },
  });

  // Tickets this week
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  weekStart.setHours(0, 0, 0, 0);

  const ticketsThisWeek = await prisma.ticket.count({
    where: {
      guildId: params.serverId,
      createdAt: { gte: weekStart },
    },
  });

  // Tickets this month
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const ticketsThisMonth = await prisma.ticket.count({
    where: {
      guildId: params.serverId,
      createdAt: { gte: monthStart },
    },
  });

  // Staff leaderboard (closedBy count)
  const staffStats = await prisma.ticket.groupBy({
    by: ["closedBy"],
    where: {
      guildId: params.serverId,
      status: "CLOSED",
      closedBy: { not: null },
    },
    _count: { id: true },
  });

  const staffLeaderboard = staffStats
    .filter((s) => s.closedBy !== null)
    .map((s) => ({
      staffId: s.closedBy!,
      ticketsClosed: s._count.id,
    }))
    .sort((a, b) => b.ticketsClosed - a.ticketsClosed);

  // Tickets per day (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const recentTickets = await prisma.ticket.findMany({
    where: {
      guildId: params.serverId,
      createdAt: { gte: sevenDaysAgo },
    },
    select: { createdAt: true },
  });

  // Group by day
  const ticketsPerDay: { date: string; count: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);
    const nextDate = new Date(date);
    nextDate.setDate(nextDate.getDate() + 1);

    const count = recentTickets.filter(
      (t) => t.createdAt >= date && t.createdAt < nextDate
    ).length;

    ticketsPerDay.push({
      date: date.toISOString().split("T")[0],
      count,
    });
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
      </div>


      <div className="mt-8">
        <TicketStats
          totalTickets={totalTickets}
          openTickets={openTickets}
          avgResolutionMs={avgResolutionMs}
          closedToday={closedToday}
          ticketsThisWeek={ticketsThisWeek}
          ticketsThisMonth={ticketsThisMonth}
          staffLeaderboard={staffLeaderboard}
          ticketsPerDay={ticketsPerDay}
        />
      </div>
    </div>
  );
}
