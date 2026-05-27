"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChannelSelector } from "@/components/selectors/channel-selector";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";

interface EmbedBuilderFormProps {
  serverId: string;
}

export function EmbedBuilderForm({ serverId }: EmbedBuilderFormProps) {
  const { t } = useLanguage();
  const [channelId, setChannelId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("#5865F2");
  const [footer, setFooter] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!channelId) {
      toast.error(t("error_invalid_channel"));
      return;
    }

    if (!description) {
      toast.error("Please add a description to the embed");
      return;
    }

    setSending(true);

    try {
      const response = await fetch(`/api/guilds/${serverId}/embeds`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channelId,
          title: title || null,
          description,
          color,
          footer: footer || null,
          imageUrl: imageUrl || null,
          thumbnailUrl: thumbnailUrl || null,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to send embed");
      }

      toast.success(t("embed_sent"));

      // Reset form
      setTitle("");
      setDescription("");
      setColor("#5865F2");
      setFooter("");
      setImageUrl("");
      setThumbnailUrl("");
    } catch (error) {
      console.error("Error sending embed:", error);
      toast.error(t("embed_error"));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Configuration Card */}
      <Card className="border bg-card p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white">{t("embed_builder")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t("embed_builder_desc")}</p>
        </div>

        <div className="space-y-6">
          {/* Channel Selector */}
          <div className="space-y-2">
            <Label htmlFor="channel" className="text-white">
              {t("channel")}
            </Label>
            <ChannelSelector
              serverId={serverId}
              value={channelId}
              onValueChange={setChannelId}
              filterType="text"
            />
            <p className="text-xs text-muted-foreground">Select where to send the embed</p>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-white">
              {t("title")} ({t("optional")})
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("embed_title_placeholder")}
              maxLength={256}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-white">
              {t("description")} *
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t("embed_description_placeholder")}
              rows={6}
              maxLength={4096}
            />
          </div>

          {/* Color */}
          <div className="space-y-2">
            <Label htmlFor="color" className="text-white">
              {t("color")}
            </Label>
            <div className="flex gap-2">
              <Input
                id="color"
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-10 w-20"
              />
              <Input
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="#5865F2"
                className="flex-1"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="space-y-2">
            <Label htmlFor="footer" className="text-white">
              {t("footer")} ({t("optional")})
            </Label>
            <Input
              id="footer"
              value={footer}
              onChange={(e) => setFooter(e.target.value)}
              placeholder={t("embed_footer_placeholder")}
              maxLength={2048}
            />
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <Label htmlFor="imageUrl" className="text-white">
              {t("image_url")} ({t("optional")})
            </Label>
            <Input
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.png"
              type="url"
            />
            <p className="text-xs text-muted-foreground">Large image at the bottom</p>
          </div>

          {/* Thumbnail URL */}
          <div className="space-y-2">
            <Label htmlFor="thumbnailUrl" className="text-white">
              {t("thumbnail_url")} ({t("optional")})
            </Label>
            <Input
              id="thumbnailUrl"
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
              placeholder="https://example.com/thumbnail.png"
              type="url"
            />
            <p className="text-xs text-muted-foreground">Small image at the top right</p>
          </div>

          {/* Send Button */}
          <Button onClick={handleSend} disabled={sending || !channelId} className="w-full">
            {sending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t("sending")}
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                {t("send_embed")}
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Preview Card */}
      <Card className="border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-white">{t("preview")}</h3>
        <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-6">
          <div
            className="space-y-4 rounded-lg border-l-4 bg-slate-800/50 p-4"
            style={{ borderLeftColor: color }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                {title && <h4 className="text-xl font-bold text-white">{title}</h4>}
                {description && (
                  <p className="whitespace-pre-wrap text-sm text-slate-300">{description}</p>
                )}
              </div>
              {thumbnailUrl && (
                <img
                  src={thumbnailUrl}
                  alt="Thumbnail"
                  className="h-20 w-20 rounded object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}
            </div>
            {imageUrl && (
              <img
                src={imageUrl}
                alt="Embed"
                className="max-h-96 w-full rounded object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}
            {footer && <p className="text-xs text-slate-400">{footer}</p>}
          </div>
        </div>
      </Card>
    </div>
  );
}
