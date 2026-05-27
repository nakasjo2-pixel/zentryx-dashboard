"use client";

import { SessionProvider } from "next-auth/react";
import { LanguageProvider } from "@/contexts/language-context";
import { ThemeProvider } from "@/contexts/theme-context";
import { Toaster } from "sonner";
import { CookieConsent } from "@/components/cookie-consent";
import { ChangelogPopup } from "@/components/changelog-popup";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <LanguageProvider>
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
            theme="dark"
          />
          <CookieConsent />
          <ChangelogPopup />
        </LanguageProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
