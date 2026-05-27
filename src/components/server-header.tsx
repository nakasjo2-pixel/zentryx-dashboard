import { StatusBadge } from "@/components/status-badge";

interface ServerHeaderProps {
  guild: {
    id: string;
    name: string;
    icon: string | null;
  };
  botOnline: boolean;
}

export function ServerHeader({ guild, botOnline }: ServerHeaderProps) {
  const iconUrl = guild.icon
    ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png?size=128`
    : null;

  return (
    <div className="border-b border-border bg-card">
      <div className="container mx-auto max-w-7xl px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {iconUrl ? (
              <img
                src={iconUrl}
                alt={guild.name}
                className="h-16 w-16 rounded-2xl ring-2 ring-border"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 text-2xl font-bold text-white ring-2 ring-border">
                {guild.name[0]}
              </div>
            )}

            <div>
              <h1 className="text-2xl font-bold text-white">{guild.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Community management dashboard
              </p>
            </div>
          </div>

          <div>
            <StatusBadge
              status={botOnline ? "online" : "offline"}
              label={botOnline ? "Bot Online" : "Bot Offline"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
