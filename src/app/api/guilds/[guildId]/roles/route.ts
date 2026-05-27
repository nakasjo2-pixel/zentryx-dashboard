import { NextResponse } from "next/server";

const DISCORD_API_BASE = "https://discord.com/api/v10";

export const revalidate = 60; // Cache 1 minute

export async function GET(
  request: Request,
  { params }: { params: { guildId: string } }
) {
  try {
    const response = await fetch(`${DISCORD_API_BASE}/guilds/${params.guildId}/roles`, {
      headers: { Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}` },
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Discord API error: ${response.status}`);
    }

    const roles = await response.json();

    return NextResponse.json(roles.filter((r: any) => r.name !== "@everyone"), {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    console.error("Failed to fetch roles:", error);
    return NextResponse.json(
      { error: "Failed to fetch roles" },
      { status: 500 }
    );
  }
}
