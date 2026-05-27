import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { serverId: string; id: string } }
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

    const responder = await prisma.autoResponder.update({
      where: { id: params.id },
      data: body,
    });

    return NextResponse.json(responder);
  } catch (error) {
    console.error("Update auto-responder error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { serverId: string; id: string } }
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

    await prisma.autoResponder.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete auto-responder error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
