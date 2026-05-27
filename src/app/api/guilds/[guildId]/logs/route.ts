import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const logSchema = z.object({
  enabled: z.boolean(),
  channelId: z.string().nullable(),
  logJoinLeave: z.boolean(),
  logTickets: z.boolean(),
});

export async function PATCH(
  request: Request,
  { params }: { params: { guildId: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = logSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { enabled, channelId, logJoinLeave, logTickets } = parsed.data;

    const updated = await prisma.logConfig.update({
      where: { guildId: params.guildId },
      data: {
        enabled,
        channelId: channelId || null,
        logJoinLeave,
        logTickets,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Failed to update log config:", error);
    return NextResponse.json(
      { error: "Failed to update config" },
      { status: 500 }
    );
  }
}
