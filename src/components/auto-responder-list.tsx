"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Edit, Power, PowerOff } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AutoResponder {
  id: string;
  trigger: string;
  response: string;
  matchType: string;
  ignoreCase: boolean;
  enabled: boolean;
}

interface AutoResponderListProps {
  responders: AutoResponder[];
  serverId: string;
}

export function AutoResponderList({ responders: initialResponders, serverId }: AutoResponderListProps) {
  const [responders, setResponders] = useState(initialResponders);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    trigger: "",
    response: "",
    matchType: "contains",
    ignoreCase: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = editingId
        ? `/api/servers/${serverId}/auto-responder/${editingId}`
        : `/api/servers/${serverId}/auto-responder`;

      const res = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error();
      const savedResponder = await res.json();

      toast.success(editingId ? "Válasz frissítve!" : "Válasz létrehozva!");
      setIsDialogOpen(false);
      setResponders((current) =>
        editingId
          ? current.map((responder) =>
              responder.id === editingId ? savedResponder : responder
            )
          : [savedResponder, ...current]
      );
      setEditingId(null);
      setFormData({ trigger: "", response: "", matchType: "contains", ignoreCase: true });
    } catch (error) {
      toast.error("Hiba történt!");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Biztosan törlöd?")) return;

    try {
      const res = await fetch(`/api/servers/${serverId}/auto-responder/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error();

      toast.success("Törölve!");
      setResponders(responders.filter((r) => r.id !== id));
    } catch (error) {
      toast.error("Hiba történt!");
    }
  };

  const handleToggle = async (id: string, enabled: boolean) => {
    try {
      const res = await fetch(`/api/servers/${serverId}/auto-responder/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: !enabled }),
      });

      if (!res.ok) throw new Error();

      toast.success(enabled ? "Kikapcsolva!" : "Bekapcsolva!");
      setResponders(
        responders.map((r) => (r.id === id ? { ...r, enabled: !enabled } : r))
      );
    } catch (error) {
      toast.error("Hiba történt!");
    }
  };

  const handleEdit = (responder: AutoResponder) => {
    setEditingId(responder.id);
    setFormData({
      trigger: responder.trigger,
      response: responder.response,
      matchType: responder.matchType,
      ignoreCase: responder.ignoreCase,
    });
    setIsDialogOpen(true);
  };

  const matchTypeLabels: Record<string, string> = {
    exact: "Pontos egyezés",
    contains: "Tartalmazza",
    starts: "Ezzel kezdődik",
    ends: "Ezzel végződik",
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Automatikus válaszok</h2>
          <p className="text-sm text-slate-400 mt-1">
            {responders.length} válasz létrehozva
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({ trigger: "", response: "", matchType: "contains", ignoreCase: true });
              }}
              className="bg-gradient-to-r from-purple-500 to-blue-500"
            >
              <Plus className="mr-2 h-4 w-4" />
              Új válasz
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-700">
            <DialogHeader>
              <DialogTitle className="text-white">
                {editingId ? "Válasz szerkesztése" : "Új automatikus válasz"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-slate-300">Trigger szó/kifejezés</Label>
                <Input
                  value={formData.trigger}
                  onChange={(e) => setFormData({ ...formData, trigger: e.target.value })}
                  placeholder="pl. hello, segítség"
                  required
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>

              <div>
                <Label className="text-slate-300">Válasz</Label>
                <Textarea
                  value={formData.response}
                  onChange={(e) => setFormData({ ...formData, response: e.target.value })}
                  placeholder="Használható változók: {user}, {username}, {server}, {channel}"
                  required
                  className="bg-slate-800 border-slate-700 text-white min-h-24"
                />
                <p className="text-xs text-slate-400 mt-1">
                  Változók: {"{user}"} - mention, {"{username}"} - név, {"{server}"} - szerver név, {"{channel}"} - csatorna
                </p>
              </div>

              <div>
                <Label className="text-slate-300">Illesztés típusa</Label>
                <Select
                  value={formData.matchType}
                  onValueChange={(value) => setFormData({ ...formData, matchType: value })}
                >
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="contains">Tartalmazza</SelectItem>
                    <SelectItem value="exact">Pontos egyezés</SelectItem>
                    <SelectItem value="starts">Ezzel kezdődik</SelectItem>
                    <SelectItem value="ends">Ezzel végződik</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="ignoreCase"
                  checked={formData.ignoreCase}
                  onChange={(e) => setFormData({ ...formData, ignoreCase: e.target.checked })}
                  className="rounded border-slate-700"
                />
                <Label htmlFor="ignoreCase" className="text-slate-300 cursor-pointer">
                  Nagy/kisbetű érzéketlen
                </Label>
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-purple-500 to-blue-500">
                {editingId ? "Frissítés" : "Létrehozás"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {responders.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-12 text-center">
            <p className="text-slate-400">Még nincsenek automatikus válaszok.</p>
          </div>
        ) : (
          responders.map((responder) => (
            <div
              key={responder.id}
              className={`rounded-xl border p-6 transition-all ${
                responder.enabled
                  ? "border-slate-700 bg-slate-900/50"
                  : "border-slate-800 bg-slate-900/30 opacity-60"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-white">
                      {responder.trigger}
                    </h3>
                    <span className="rounded-full bg-purple-500/10 border border-purple-500/30 px-2.5 py-0.5 text-xs font-medium text-purple-400">
                      {matchTypeLabels[responder.matchType]}
                    </span>
                    {responder.ignoreCase && (
                      <span className="rounded-full bg-slate-700 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                        Aa
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-400 whitespace-pre-wrap">
                    {responder.response}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleToggle(responder.id, responder.enabled)}
                    className="text-slate-400 hover:text-white"
                  >
                    {responder.enabled ? (
                      <Power className="h-4 w-4 text-green-500" />
                    ) : (
                      <PowerOff className="h-4 w-4 text-slate-500" />
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleEdit(responder)}
                    className="text-slate-400 hover:text-white"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(responder.id)}
                    className="text-slate-400 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
