import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { z } from "zod";

const settingsSchema = z.object({
  locale: z.enum(["en", "hu"]),
});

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
    const parsed = settingsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { locale } = parsed.data;

    const updated = await prisma.guild.update({
      where: { id: params.guildId },
      data: { locale },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Failed to update guild settings:", error);
    return NextResponse.json(
      { error: "Failed to update settings" },
      { status: 500 }
    );
  }
}

export async function DELETE(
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

    // Delete the guild and all cascading config data
    await prisma.guild.delete({
      where: { id: params.guildId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete guild data:", error);
    return NextResponse.json(
      { error: "Failed to delete server data" },
      { status: 500 }
    );
  }
}
