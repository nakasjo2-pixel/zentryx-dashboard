import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const levelConfigSchema = z.object({
  enabled: z.boolean(),
  xpPerMessage: z.number().min(1).max(100),
  xpCooldown: z.number().min(5000).max(300000),
  levelUpChannel: z.string().nullable(),
  levelUpMessage: z.string().min(1).max(500),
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

    const body = await req.json();
    const parsed = levelConfigSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await prisma.levelConfig.upsert({
      where: { guildId: params.guildId },
      create: {
        guildId: params.guildId,
        ...parsed.data,
      },
      update: parsed.data,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating level config:", error);
    return NextResponse.json(
      { error: "Failed to update config" },
      { status: 500 }
    );
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: { guildId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const config = await prisma.levelConfig.findUnique({
      where: { guildId: params.guildId },
    });

    const leaderboard = await prisma.userLevel.findMany({
      where: { guildId: params.guildId },
      orderBy: [{ level: "desc" }, { xp: "desc" }],
      take: 25,
    });

    const rewards = await prisma.levelReward.findMany({
      where: { guildId: params.guildId },
      orderBy: { level: "asc" },
    });

    return NextResponse.json({ config, leaderboard, rewards });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch config" },
      { status: 500 }
    );
  }
}
