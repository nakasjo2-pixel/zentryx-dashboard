"use client";

import { useState } from "react";
import { Bell, X } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Üdv a Zentryx-ben!",
    message: "Sikeresen beállítottad a botodat. Fedezd fel a funkciókat!",
    time: "Most",
    read: false,
  },
  {
    id: "2",
    title: "Új funkció",
    message: "Az Auto Válasz rendszer mostantól elérhető!",
    time: "1 órája",
    read: false,
  },
];

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative flex items-center justify-center h-9 w-9 rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-12 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-800 bg-slate-900 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 p-4">
              <h3 className="text-sm font-semibold text-white">Értesítések</h3>
              <button
                onClick={markAllRead}
                className="text-xs text-purple-400 hover:text-purple-300"
              >
                Mind olvasott
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-400">
                  Nincs értesítés
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`border-b border-slate-800/50 p-4 transition-colors ${
                      notification.read ? "opacity-60" : "bg-purple-500/5"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-white">
                          {!notification.read && (
                            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-purple-500" />
                          )}
                          {notification.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">{notification.message}</p>
                      </div>
                      <span className="text-xs text-slate-500 whitespace-nowrap">{notification.time}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
