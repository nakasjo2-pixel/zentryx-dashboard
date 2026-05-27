import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const moderationSchema = z.object({
  enabled: z.boolean(),
  antiSpamEnabled: z.boolean(),
  antiSpamMaxMessages: z.number().min(2).max(20),
  antiSpamInterval: z.number().min(1000).max(30000),
  antiInviteEnabled: z.boolean(),
  antiMassMention: z.boolean(),
  massMentionLimit: z.number().min(2).max(30),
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
    const parsed = moderationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await prisma.moderationConfig.upsert({
      where: { guildId: params.guildId },
      create: {
        guildId: params.guildId,
        ...parsed.data,
      },
      update: parsed.data,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating moderation config:", error);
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

    const config = await prisma.moderationConfig.findUnique({
      where: { guildId: params.guildId },
    });

    const warnings = await prisma.warning.findMany({
      where: { guildId: params.guildId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json({ config, warnings });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch config" },
      { status: 500 }
    );
  }
}
