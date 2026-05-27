"use client";

import { useState, useEffect } from "react";
import { X, Sparkles } from "lucide-react";

const CHANGELOG_VERSION = "1.0.0";

const changes = [
  { type: "new", text: "Auto Válasz rendszer" },
  { type: "new", text: "Mini játékok (/games 8ball, coinflip, dice, rps)" },
  { type: "new", text: "Élő üzenet előnézet" },
  { type: "new", text: "Sötét/Világos téma váltó" },
  { type: "new", text: "Bot online státusz jelző" },
  { type: "new", text: "Értesítések rendszer" },
  { type: "improvement", text: "Sidebar keresés funkció" },
  { type: "improvement", text: "Breadcrumb navigáció" },
  { type: "fix", text: "Dropdown háttér átlátszóság javítva" },
  { type: "fix", text: "Sidebar scrollozás javítva" },
];

export function ChangelogPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const lastSeen = localStorage.getItem("changelog_version");
    if (lastSeen !== CHANGELOG_VERSION) {
      setShow(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem("changelog_version", CHANGELOG_VERSION);
    setShow(false);
  };

  if (!show) return null;

  return (
    <>
      <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="fixed left-1/2 top-1/2 z-[10000] w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-400" />
            <h2 className="text-lg font-bold text-white">Újdonságok v{CHANGELOG_VERSION}</h2>
          </div>
          <button onClick={handleClose} className="text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 max-h-80 overflow-y-auto">
          {changes.map((change, i) => (
            <div key={i} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex-shrink-0 rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                  change.type === "new"
                    ? "bg-green-500/10 text-green-400"
                    : change.type === "improvement"
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-orange-500/10 text-orange-400"
                }`}
              >
                {change.type === "new" ? "Új" : change.type === "improvement" ? "Javítás" : "Fix"}
              </span>
              <p className="text-sm text-slate-300">{change.text}</p>
            </div>
          ))}
        </div>

        <button
          onClick={handleClose}
          className="mt-6 w-full rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 py-2.5 text-sm font-medium text-white transition-all hover:from-purple-600 hover:to-blue-600"
        >
          Értem, jó!
        </button>
      </div>
    </>
  );
}
