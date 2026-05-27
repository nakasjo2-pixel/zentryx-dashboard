import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const guildId = req.nextUrl.searchParams.get("guildId");

  if (!guildId) {
    return NextResponse.json({ online: false }, { status: 400 });
  }

  const startedAt = Date.now();

  try {
    const botApiUrl = process.env.BOT_API_URL;
    if (!botApiUrl) {
      throw new Error("BOT_API_URL is not configured");
    }

    const res = await fetch(`${botApiUrl}/api/status?guildId=${guildId}`, {
      signal: AbortSignal.timeout(800),
    });

    if (res.ok) {
      const data = await res.json();
      return NextResponse.json({
        online: Boolean(data.online),
        latency: data.latency || Date.now() - startedAt,
      });
    }
  } catch {
    // Fall back to Discord REST below when the local bot API is not running.
  }

  try {
    const res = await fetch(`https://discord.com/api/v10/guilds/${guildId}`, {
      headers: {
        Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });

    if (res.ok) {
      return NextResponse.json({
        online: true,
        latency: Date.now() - startedAt,
      });
    }
  } catch {
    // Fall back to checking whether the configured bot token is valid.
  }

  try {
    const res = await fetch("https://discord.com/api/v10/users/@me", {
      headers: {
        Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });

    return NextResponse.json({
      online: res.ok,
      latency: Date.now() - startedAt,
    });
  } catch {
    return NextResponse.json({ online: false, latency: null });
  }
}
