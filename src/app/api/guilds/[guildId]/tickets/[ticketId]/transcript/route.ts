import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";

export async function GET(
  request: Request,
  { params }: { params: { guildId: string; ticketId: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Check permissions
  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.guildId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // Fetch ticket
  const ticket = await prisma.ticket.findFirst({
    where: {
      id: params.ticketId,
      guildId: params.guildId,
    },
  });

  if (!ticket) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  // Since we don't store messages in the DB, return ticket metadata
  // In the future, this could fetch from Discord API if the channel still exists
  const transcript = {
    ticket: {
      id: ticket.id,
      channelId: ticket.channelId,
      status: ticket.status,
      openedBy: ticket.openedBy,
      closedBy: ticket.closedBy,
      createdAt: ticket.createdAt.toISOString(),
      closedAt: ticket.closedAt?.toISOString() || null,
    },
    guildId: params.guildId,
    messages: [], // No messages stored yet - placeholder for future Discord API integration
    note: "Message history is not currently stored. This transcript contains ticket metadata only.",
  };

  return NextResponse.json(transcript);
}
