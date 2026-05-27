import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const ticketSchema = z.object({
  enabled: z.boolean(),
  categoryId: z.string().nullable().optional(),
  staffRoleId: z.string().nullable().optional(),
  panelTitle: z.string().max(256).optional(),
  panelDescription: z.string().max(2000).optional(),
  panelButtonText: z.string().max(80).optional(),
  panelChannelId: z.string().nullable().optional(),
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
    const parsed = ticketSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { enabled, categoryId, panelChannelId, staffRoleId } = parsed.data;

    const updated = await prisma.ticketConfig.update({
      where: { guildId: params.guildId },
      data: {
        enabled,
        categoryId: categoryId || null,
        panelChannelId: panelChannelId || null,
        staffRoleId: staffRoleId || null,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Failed to update ticket config:", error);
    return NextResponse.json(
      { error: "Failed to update config" },
      { status: 500 }
    );
  }
}
