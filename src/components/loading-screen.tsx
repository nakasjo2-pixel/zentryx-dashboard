"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950 animate-fade-out">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-6">Zentryx</h1>

        <div className="flex items-center justify-center gap-2">
          <div className="h-2 w-2 rounded-full bg-white animate-[pulse_1.5s_ease-in-out_infinite]" />
          <div className="h-2 w-2 rounded-full bg-white animate-[pulse_1.5s_ease-in-out_0.2s_infinite]" />
          <div className="h-2 w-2 rounded-full bg-white animate-[pulse_1.5s_ease-in-out_0.4s_infinite]" />
        </div>
      </div>
    </div>
  );
}
