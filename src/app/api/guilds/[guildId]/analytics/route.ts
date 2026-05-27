import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { guildId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const now = new Date();
    const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const last30Days = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [
      totalTickets,
      openTickets,
      ticketsLast7Days,
      totalWarnings,
      warningsLast7Days,
      totalLevelUsers,
      topLevelUsers,
      totalGiveaways,
      activeGiveaways,
      totalSuggestions,
    ] = await Promise.all([
      prisma.ticket.count({ where: { guildId: params.guildId } }),
      prisma.ticket.count({ where: { guildId: params.guildId, status: "OPEN" } }),
      prisma.ticket.count({
        where: { guildId: params.guildId, createdAt: { gte: last7Days } },
      }),
      prisma.warning.count({ where: { guildId: params.guildId } }),
      prisma.warning.count({
        where: { guildId: params.guildId, createdAt: { gte: last7Days } },
      }),
      prisma.userLevel.count({ where: { guildId: params.guildId } }),
      prisma.userLevel.findMany({
        where: { guildId: params.guildId },
        orderBy: [{ level: "desc" }, { xp: "desc" }],
        take: 5,
      }),
      prisma.giveaway.count({ where: { guildId: params.guildId } }),
      prisma.giveaway.count({ where: { guildId: params.guildId, ended: false } }),
      prisma.suggestion.count({ where: { guildId: params.guildId } }),
    ]);

    // Ticket activity per day (last 7 days)
    const ticketsByDay = [];
    for (let i = 6; i >= 0; i--) {
      const dayStart = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);

      const count = await prisma.ticket.count({
        where: {
          guildId: params.guildId,
          createdAt: { gte: dayStart, lt: dayEnd },
        },
      });

      ticketsByDay.push({
        date: dayStart.toISOString().split("T")[0],
        count,
      });
    }

    return NextResponse.json({
      tickets: {
        total: totalTickets,
        open: openTickets,
        last7Days: ticketsLast7Days,
        byDay: ticketsByDay,
      },
      moderation: {
        totalWarnings,
        warningsLast7Days,
      },
      leveling: {
        totalUsers: totalLevelUsers,
        topUsers: topLevelUsers,
      },
      giveaways: {
        total: totalGiveaways,
        active: activeGiveaways,
      },
      suggestions: {
        total: totalSuggestions,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
