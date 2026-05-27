"use client";

import { useLanguage } from "@/contexts/language-context";
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-800 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500">
                <Image src="/logo.png" alt="Zentryx" width={32} height={32} className="rounded" />
              </div>
              <span className="text-2xl font-bold text-white">Zentryx</span>
            </div>
            <p className="mb-6 max-w-sm text-slate-400">
              {t("landing_footer_tagline")}
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="https://discord.gg/CC44U6Y3RW"
                target="_blank"
                className="text-slate-400 transition-colors hover:text-white"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
              {t("landing_footer_product")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="#features" className="text-slate-400 transition-colors hover:text-white">
                  {t("landing_footer_features")}
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-slate-400 transition-colors hover:text-white">
                  {t("landing_footer_pricing")}
                </Link>
              </li>
              <li>
                <Link href="#roadmap" className="text-slate-400 transition-colors hover:text-white">
                  {t("landing_footer_roadmap")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
              {t("landing_footer_legal")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/terms" className="text-slate-400 transition-colors hover:text-white">
                  {t("landing_footer_terms")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-400 transition-colors hover:text-white">
                  {t("landing_footer_privacy")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
          <p>{t("landing_footer_copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
