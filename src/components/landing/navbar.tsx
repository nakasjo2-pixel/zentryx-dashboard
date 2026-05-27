"use client";

import { useLanguage } from "@/contexts/language-context";
import Link from "next/link";
import Image from "next/image";
import { SignInButton } from "@/components/sign-in-button";
import { useState, useEffect } from "react";

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800/80 bg-slate-900/95 backdrop-blur-xl shadow-lg"
          : "border-b border-slate-800/0 bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image src="/logo.png" alt="Zentryx" width={36} height={36} className="rounded-lg transition-transform group-hover:scale-110" />
            <span className="text-xl font-black text-white">Zentryx</span>
          </Link>

          {/* Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="#features"
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white relative group"
            >
              {t("landing_footer_features")}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 transition-all group-hover:w-full" />
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white relative group"
            >
              {t("landing_how_title")}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 transition-all group-hover:w-full" />
            </Link>
            <Link
              href="#pricing"
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white relative group"
            >
              {t("landing_footer_pricing")}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 transition-all group-hover:w-full" />
            </Link>
            <Link
              href="#roadmap"
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white relative group"
            >
              {t("landing_footer_roadmap")}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 transition-all group-hover:w-full" />
            </Link>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <SignInButton />
          </div>
        </div>
      </div>
    </nav>
  );
}
