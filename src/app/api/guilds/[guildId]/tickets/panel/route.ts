import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";

const DISCORD_API_BASE = "https://discord.com/api/v10";

export async function POST(
  req: NextRequest,
  { params }: { params: { guildId: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check permissions
    const guilds = await getUserGuilds(session.user.accessToken);
    const guild = guilds.find((g) => g.id === params.guildId);

    if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
      return NextResponse.json({ error: "Permission denied" }, { status: 403 });
    }

    const body = await req.json();
    const { panelChannelId, categoryId, staffRoleId, panelTitle, panelDescription, panelButtonText } = body;

    if (!panelChannelId || !categoryId || !staffRoleId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Create or update ticket config first
    await prisma.ticketConfig.upsert({
      where: { guildId: params.guildId },
      create: {
        guildId: params.guildId,
        enabled: true,
        categoryId,
        staffRoleId,
        panelChannelId,
        panelTitle,
        panelDescription,
        panelButtonText,
      },
      update: {
        enabled: true,
        categoryId,
        staffRoleId,
        panelChannelId,
        panelTitle,
        panelDescription,
        panelButtonText,
      },
    });

    const embed = {
      title: panelTitle || "🎫 Support Tickets",
      description: panelDescription || "Click the button below to open a support ticket!",
      color: 0x5865f2,
    };

    const components = [
      {
        type: 1,
        components: [
          {
            type: 2,
            style: 1,
            label: panelButtonText || "Open Ticket",
            custom_id: "ticket_open",
            emoji: { name: "🎫" },
          },
        ],
      },
    ];

    const response = await fetch(
      `${DISCORD_API_BASE}/channels/${panelChannelId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ embeds: [embed], components }),
      }
    );

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `Discord API error: ${response.status}`);
    }

    const message = await response.json();

    await prisma.ticketConfig.update({
      where: { guildId: params.guildId },
      data: { panelMessageId: message.id },
    });

    return NextResponse.json({ success: true, messageId: message.id });
  } catch (error) {
    console.error("Failed to create ticket panel:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create panel" },
      { status: 500 }
    );
  }
}
