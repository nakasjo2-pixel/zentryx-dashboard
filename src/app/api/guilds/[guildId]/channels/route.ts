import { NextResponse } from "next/server";
import { getGuildChannels } from "@/lib/discord";

export const revalidate = 60; // Cache 1 minute

export async function GET(
  request: Request,
  { params }: { params: { guildId: string } }
) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");

    const channels = await getGuildChannels(params.guildId);

    let filtered = channels;
    if (type === "text") {
      filtered = channels.filter((ch) => ch.type === 0);
    } else if (type === "category") {
      filtered = channels.filter((ch) => ch.type === 4);
    }

    filtered.sort((a, b) => a.position - b.position);

    return NextResponse.json(filtered, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    console.error("Failed to fetch channels:", error);
    return NextResponse.json(
      { error: "Failed to fetch channels" },
      { status: 500 }
    );
  }
}
