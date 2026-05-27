import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const suggestionConfigSchema = z.object({
  enabled: z.boolean(),
  channelId: z.string().nullable(),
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
    const parsed = suggestionConfigSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    await prisma.suggestionConfig.upsert({
      where: { guildId: params.guildId },
      create: { guildId: params.guildId, ...parsed.data },
      update: parsed.data,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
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

    const config = await prisma.suggestionConfig.findUnique({
      where: { guildId: params.guildId },
    });

    const suggestions = await prisma.suggestion.findMany({
      where: { guildId: params.guildId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return NextResponse.json({ config, suggestions });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
