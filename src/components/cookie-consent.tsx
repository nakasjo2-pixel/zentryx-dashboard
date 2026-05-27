"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="mx-auto max-w-4xl rounded-xl border border-slate-700 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-sm">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <h3 className="mb-2 text-lg font-semibold text-white">
              Sütiket használunk
            </h3>
            <p className="mb-4 text-sm text-slate-400">
              A weboldalunk sütiket használ a felhasználói élmény javítása, a
              forgalom elemzése és a személyre szabott tartalom biztosítása
              érdekében. A sütik használatával elfogadod az{" "}
              <a
                href="/privacy"
                className="text-purple-400 hover:text-purple-300 underline"
              >
                Adatvédelmi szabályzatunkat
              </a>{" "}
              és a{" "}
              <a
                href="/terms"
                className="text-purple-400 hover:text-purple-300 underline"
              >
                Felhasználási feltételeinket
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={acceptCookies}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              >
                Elfogadom
              </Button>
              <Button
                onClick={declineCookies}
                variant="outline"
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                Elutasítom
              </Button>
            </div>
          </div>
          <button
            onClick={declineCookies}
            className="text-slate-400 hover:text-white transition-colors"
            aria-label="Bezárás"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
