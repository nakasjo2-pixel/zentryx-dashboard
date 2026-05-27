"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";

interface Channel {
  id: string;
  name: string;
  type: number;
  position: number;
}

interface ChannelSelectorProps {
  serverId: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  filterType?: "text" | "voice" | "category" | "all";
  disabled?: boolean;
}

export function ChannelSelector({
  serverId,
  value,
  onValueChange,
  placeholder,
  filterType = "text",
  disabled = false,
}: ChannelSelectorProps) {
  const { t } = useLanguage();
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchChannels();
  }, [serverId, filterType]);

  const fetchChannels = async () => {
    setLoading(true);
    setError(null);

    try {
      const typeParam = filterType === "all" ? "" : `?type=${filterType}`;
      const response = await fetch(`/api/guilds/${serverId}/channels${typeParam}`);

      if (!response.ok) {
        throw new Error("Failed to fetch channels");
      }

      const data = await response.json();

      // Sort by position
      const sortedChannels = data.sort((a: Channel, b: Channel) => a.position - b.position);
      setChannels(sortedChannels);
    } catch (err) {
      console.error("Error fetching channels:", err);
      setError("Failed to load channels");
      setChannels([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>{t("loading")}</span>
      </div>
    );
  }

  if (error || channels.length === 0) {
    return (
      <div className="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive">
        {error || "No channels found"}
      </div>
    );
  }

  const selectedChannel = channels.find((ch) => ch.id === value);

  return (
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder || t("welcome_channel_placeholder")}>
          {selectedChannel && (
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">#</span>
              <span>{selectedChannel.name}</span>
            </div>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {channels.map((channel) => (
          <SelectItem key={channel.id} value={channel.id}>
            # {channel.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
