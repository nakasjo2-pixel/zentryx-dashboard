import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { withRateLimit } from "@/lib/api-utils";
import { z } from "zod";

const embedSchema = z.object({
  channelId: z.string().min(1, "Channel is required"),
  title: z.string().max(256).optional(),
  description: z.string().min(1, "Description is required").max(4096),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid hex color"),
  footer: z.string().max(2048).optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  thumbnailUrl: z.string().url().optional().or(z.literal("")),
});

export async function POST(
  req: NextRequest,
  { params }: { params: { guildId: string } }
) {
  try {
    // Rate limit: 5 embeds per minute
    const rateLimitResponse = withRateLimit(req, 5);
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
    const parsed = embedSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { channelId, title, description, color, footer, imageUrl, thumbnailUrl } = parsed.data;

    // Send to bot API
    const botApiUrl = process.env.BOT_API_URL || "http://localhost:3001";
    const botApiSecret = process.env.BOT_API_SECRET;

    if (!botApiSecret) {
      return NextResponse.json(
        { error: "Bot API not configured" },
        { status: 500 }
      );
    }

    const botResponse = await fetch(`${botApiUrl}/embeds`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${botApiSecret}`,
      },
      body: JSON.stringify({
        guildId: params.guildId,
        channelId,
        title,
        description,
        color,
        footer,
        imageUrl: imageUrl || undefined,
        thumbnailUrl: thumbnailUrl || undefined,
      }),
    });

    if (!botResponse.ok) {
      const error = await botResponse.json().catch(() => ({ error: "Bot API error" }));
      throw new Error(error.error || "Failed to send embed");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending embed:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to send embed" },
      { status: 500 }
    );
  }
}
