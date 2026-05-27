"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Search, MessageSquare, Shield, TrendingUp, Gift, Settings, X } from "lucide-react";

const actions = [
  { icon: MessageSquare, label: "Üdvözlő beállítás", path: "welcome" },
  { icon: Shield, label: "Moderáció", path: "moderation" },
  { icon: TrendingUp, label: "Szintrendszer", path: "leveling" },
  { icon: Gift, label: "Nyereményjáték", path: "giveaways" },
  { icon: Settings, label: "Beállítások", path: "settings" },
];

export function QuickActions() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const params = useParams();
  const router = useRouter();
  const serverId = params?.serverId as string | undefined;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!open || !serverId) return null;

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div className="fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="fixed left-1/2 top-1/4 z-[9999] w-full max-w-lg -translate-x-1/2 rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Gyors navigáció... (Ctrl+K)"
            className="flex-1 bg-transparent text-white placeholder-slate-400 outline-none"
          />
          <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-2">
          {filtered.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.path}
                onClick={() => {
                  router.push(`/dashboard/${serverId}/${action.path}`);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <Icon className="h-4 w-4 text-purple-400" />
                {action.label}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <p className="px-4 py-6 text-center text-sm text-slate-400">Nincs találat</p>
          )}
        </div>

        <div className="border-t border-slate-800 px-4 py-2">
          <p className="text-xs text-slate-500">
            <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px]">Enter</kbd> Megnyitás
            <span className="mx-2">·</span>
            <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px]">Esc</kbd> Bezárás
          </p>
        </div>
      </div>
    </>
  );
}
