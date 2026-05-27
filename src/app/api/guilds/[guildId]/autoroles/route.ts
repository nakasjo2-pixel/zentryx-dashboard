import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const autoRoleSchema = z.object({
  enabled: z.boolean(),
  roleIds: z.array(z.string()),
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
    const parsed = autoRoleSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { enabled, roleIds } = parsed.data;

    await prisma.autoRoleConfig.update({
      where: { guildId: params.guildId },
      data: {
        enabled,
        roleIds,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating auto role config:", error);
    return NextResponse.json(
      { error: "Failed to update config" },
      { status: 500 }
    );
  }
}
