"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Save, Trash2, FileText } from "lucide-react";
import { toast } from "sonner";

interface EmbedTemplate {
  id: string;
  name: string;
  title: string | null;
  description: string | null;
  color: string | null;
  footer: string | null;
  createdAt: string;
}

interface EmbedTemplatesProps {
  serverId: string;
}

export function EmbedTemplates({ serverId }: EmbedTemplatesProps) {
  const { t } = useLanguage();
  const [templates, setTemplates] = useState<EmbedTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // New template form
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("#5865F2");
  const [footer, setFooter] = useState("");

  const fetchTemplates = async () => {
    try {
      const res = await fetch(`/api/guilds/${serverId}/templates`);
      const data = await res.json();
      setTemplates(data.templates || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    fetchTemplates();
  }, [serverId]);

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error(t("error"));
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/guilds/${serverId}/templates`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          title: title || null,
          description: description || null,
          color: color || null,
          footer: footer || null,
          thumbnail: null,
          image: null,
        }),
      });

      if (!res.ok) throw new Error();
      toast.success(t("save_success"));
      setName("");
      setTitle("");
      setDescription("");
      setColor("#5865F2");
      setFooter("");
      await fetchTemplates();
    } catch {
      toast.error(t("save_error"));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/guilds/${serverId}/templates`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      setTemplates(templates.filter((t) => t.id !== id));
      toast.success(t("save_success"));
    } catch {
      toast.error(t("save_error"));
    }
  };

  return (
    <Card className="border-slate-800 bg-slate-900/50 p-6">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="h-6 w-6 text-indigo-400" />
        <h2 className="text-xl font-semibold text-white">{t("embed_templates")}</h2>
      </div>

      {/* Save new template */}
      <div className="space-y-3 rounded-lg border border-slate-700 bg-slate-800/30 p-4 mb-6">
        <h3 className="text-sm font-medium text-white">{t("new_template")}</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label className="text-slate-400">{t("template_name")}</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 border-slate-700 bg-slate-800 text-white"
              placeholder="welcome-embed"
            />
          </div>
          <div>
            <Label className="text-slate-400">{t("color")}</Label>
            <Input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="mt-1 h-9 border-slate-700 bg-slate-800"
            />
          </div>
        </div>
        <div>
          <Label className="text-slate-400">{t("title")}</Label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 border-slate-700 bg-slate-800 text-white"
          />
        </div>
        <div>
          <Label className="text-slate-400">{t("description")}</Label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
            rows={3}
          />
        </div>
        <div>
          <Label className="text-slate-400">{t("footer")}</Label>
          <Input
            value={footer}
            onChange={(e) => setFooter(e.target.value)}
            className="mt-1 border-slate-700 bg-slate-800 text-white"
          />
        </div>
        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-gradient-to-r from-purple-500 to-blue-500"
        >
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          {t("save")}
        </Button>
      </div>

      {/* Existing templates */}
      {loading ? (
        <div className="animate-pulse space-y-2">
          {[1, 2].map((i) => (
            <div key={i} className="h-16 rounded-lg bg-slate-800" />
          ))}
        </div>
      ) : templates.length === 0 ? (
        <p className="text-slate-400">{t("no_templates")}</p>
      ) : (
        <div className="space-y-2">
          {templates.map((tmpl) => (
            <div
              key={tmpl.id}
              className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/50 p-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className="h-4 w-4 rounded"
                  style={{ backgroundColor: tmpl.color || "#5865F2" }}
                />
                <div>
                  <p className="text-sm font-medium text-white">{tmpl.name}</p>
                  <p className="text-xs text-slate-400">{tmpl.title || tmpl.description?.slice(0, 50) || "—"}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(tmpl.id)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
