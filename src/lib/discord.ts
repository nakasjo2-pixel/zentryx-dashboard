const DISCORD_API_BASE = "https://discord.com/api/v10";

export interface DiscordGuild {
  id: string;
  name: string;
  icon: string | null;
  owner: boolean;
  permissions: string;
}

export interface DiscordChannel {
  id: string;
  name: string;
  type: number;
  position: number;
}

const MANAGE_GUILD = 0x20;
const ADMINISTRATOR = 0x8;

export function hasManagePermission(permissions: string): boolean {
  const perms = BigInt(permissions);
  const adminBit = BigInt(ADMINISTRATOR);
  const manageBit = BigInt(MANAGE_GUILD);
  return (perms & adminBit) !== BigInt(0) || (perms & manageBit) !== BigInt(0);
}

export async function getUserGuilds(accessToken: string): Promise<DiscordGuild[]> {
  const response = await fetch(`${DISCORD_API_BASE}/users/@me/guilds`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 300 }, // Cache 5 minutes
  });

  if (!response.ok) {
    throw new Error(`Discord API error: ${response.status}`);
  }

  return response.json();
}

export async function getGuildChannels(guildId: string): Promise<DiscordChannel[]> {
  const response = await fetch(`${DISCORD_API_BASE}/guilds/${guildId}/channels`, {
    headers: { Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}` },
    next: { revalidate: 60 }, // Cache 1 minute
  });

  if (!response.ok) {
    throw new Error(`Discord API error: ${response.status}`);
  }

  return response.json();
}

export function getTextChannels(channels: DiscordChannel[]): DiscordChannel[] {
  return channels.filter((ch) => ch.type === 0).sort((a, b) => a.position - b.position);
}

export function getBotInviteUrl(clientId: string, guildId?: string): string {
  // Permission integer: MANAGE_CHANNELS + MANAGE_ROLES + SEND_MESSAGES + EMBED_LINKS + VIEW_CHANNEL + READ_MESSAGE_HISTORY + MANAGE_MESSAGES
  const permissionBits = 268446768;

  const params = new URLSearchParams({
    client_id: clientId,
    permissions: permissionBits.toString(),
    scope: "bot applications.commands",
  });

  if (guildId) {
    params.set("guild_id", guildId);
    params.set("disable_guild_select", "true");
  }

  return `https://discord.com/api/oauth2/authorize?${params.toString()}`;
}
