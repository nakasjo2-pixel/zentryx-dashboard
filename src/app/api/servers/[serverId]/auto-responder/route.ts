import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";

export async function POST(
  req: NextRequest,
  { params }: { params: { serverId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const guilds = await getUserGuilds(session.user.accessToken);
    const guild = guilds.find((g) => g.id === params.serverId);

    if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const { trigger, response, matchType, ignoreCase } = body;

    const responder = await prisma.autoResponder.create({
      data: {
        guildId: params.serverId,
        trigger,
        response,
        matchType: matchType || "contains",
        ignoreCase: ignoreCase ?? true,
      },
    });

    return NextResponse.json(responder);
  } catch (error) {
    console.error("Create auto-responder error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
