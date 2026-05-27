import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { withRateLimit } from "@/lib/api-utils";

export async function POST(
  req: NextRequest,
  { params }: { params: { guildId: string } }
) {
  try {
    // Rate limit: 3 tests per minute
    const rateLimitResponse = withRateLimit(req, 3);
    if (rateLimitResponse) return rateLimitResponse;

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
    const { channelId, message } = body;

    if (!channelId || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Send test message via bot API
    const botApiUrl = process.env.BOT_API_URL || "http://localhost:3001";
    const botApiSecret = process.env.BOT_API_SECRET;

    if (!botApiSecret) {
      return NextResponse.json(
        { error: "Bot API not configured" },
        { status: 500 }
      );
    }

    const botResponse = await fetch(`${botApiUrl}/test/welcome`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${botApiSecret}`,
      },
      body: JSON.stringify({
        guildId: params.guildId,
        channelId,
        message,
        userId: session.user.discordId,
      }),
    });

    if (!botResponse.ok) {
      const error = await botResponse.json().catch(() => ({ error: "Bot API error" }));
      throw new Error(error.error || "Failed to send test message");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending test welcome message:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
