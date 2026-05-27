"use client";

interface WelcomeMessagePreviewProps {
  message: string;
  username?: string;
  serverName?: string;
  memberCount?: number;
}

export function WelcomeMessagePreview({
  message,
  username = "Példa Felhasználó",
  serverName = "Példa Szerver",
  memberCount = 1234,
}: WelcomeMessagePreviewProps) {
  const previewMessage = message
    .replace(/\{user\}/g, `@${username}`)
    .replace(/\{username\}/g, username)
    .replace(/\{server\}/g, serverName)
    .replace(/\{memberCount\}/g, memberCount.toString());

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-6">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-400 uppercase mb-2">
          Élő előnézet
        </h3>
      </div>

      {/* Discord message style */}
      <div className="space-y-3">
        <div className="flex gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">Z</span>
          </div>

          {/* Message content */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-white">Zentryx</span>
              <span className="text-xs bg-purple-500 text-white px-1.5 py-0.5 rounded">
                BOT
              </span>
              <span className="text-xs text-slate-400">
                Ma {new Date().toLocaleTimeString("hu-HU", { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
            <div className="text-slate-300 text-sm whitespace-pre-wrap">
              {previewMessage || "Üdvözlő üzenet előnézete..."}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-700">
        <p className="text-xs text-slate-400">
          Használható változók: <code className="bg-slate-800 px-1 py-0.5 rounded">{"{user}"}</code>,{" "}
          <code className="bg-slate-800 px-1 py-0.5 rounded">{"{username}"}</code>,{" "}
          <code className="bg-slate-800 px-1 py-0.5 rounded">{"{server}"}</code>,{" "}
          <code className="bg-slate-800 px-1 py-0.5 rounded">{"{memberCount}"}</code>
        </p>
      </div>
    </div>
  );
}
