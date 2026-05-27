"use client";

import { useLanguage } from "@/contexts/language-context";
import { Language } from "@/lib/translations";
import { Check } from "lucide-react";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const languages: Array<{ code: Language; label: string; flag: string }> = [
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "hu", label: "Magyar", flag: "🇭🇺" },
  ];

  return (
    <div className="space-y-1">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
            language === lang.code
              ? "bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-white shadow-lg shadow-purple-500/10"
              : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-lg">{lang.flag}</span>
            <span>{lang.label}</span>
          </div>
          {language === lang.code && <Check className="h-4 w-4 text-purple-400" />}
        </button>
      ))}
    </div>
  );
}
