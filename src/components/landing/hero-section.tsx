"use client";

import { useLanguage } from "@/contexts/language-context";
import { SignInButton } from "@/components/sign-in-button";
import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; opacity: number }> = [];

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticles = () => {
      particles = [];
      const count = Math.max(40, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 18000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.offsetWidth,
          y: Math.random() * canvas.offsetHeight,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.4 + 0.1,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.offsetWidth;
        if (p.x > canvas.offsetWidth) p.x = 0;
        if (p.y < 0) p.y = canvas.offsetHeight;
        if (p.y > canvas.offsetHeight) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168, 85, 247, ${p.opacity})`;
        ctx.fill();
      });

      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    createParticles();
    animate();
    const handleResize = () => {
      resize();
      createParticles();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

interface HeroSectionProps {
  authError?: string;
}

export function HeroSection({ authError }: HeroSectionProps) {
  const { t } = useLanguage();
  const hasAuthError = Boolean(authError);

  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-16">
      <ParticleBackground />
      <div className="absolute inset-0 bg-slate-950/60" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Bal oldal */}
          <div className="space-y-8 animate-[fadeInUp_0.8s_ease-out]">
            <h1 className="text-5xl font-black leading-tight text-white lg:text-7xl">
              A legjobb Discord bot<br />
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                a közösségednek
              </span>
            </h1>

            <p className="text-xl text-slate-400 max-w-lg">
              Moderáció, ticketek, szintrendszer, giveaway-ek és 20+ funkció egy helyen. Ingyenes, magyar, és egyszerű.
            </p>

            {hasAuthError && (
              <div className="max-w-lg rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm leading-relaxed text-red-100">
                Nem siker&uuml;lt elind&iacute;tani a Discord bejelentkez&eacute;st. Ellen&ouml;rizd a Discord OAuth be&aacute;ll&iacute;t&aacute;sokat, &eacute;s add hozz&aacute; ezt a redirect URL-t: http://localhost:3000/api/auth/callback/discord
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              <SignInButton className="!h-auto rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 text-lg shadow-lg shadow-purple-500/25 transition-all hover:scale-105 hover:from-purple-600 hover:to-blue-600 hover:shadow-xl" />

              <Link
                href="https://discord.gg/CC44U6Y3RW"
                target="_blank"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-8 py-4 text-lg font-medium text-white transition-all hover:border-purple-500/50 hover:bg-slate-800 hover:scale-105"
              >
                Discord szerver
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="flex gap-10 pt-4">
              <div>
                <div className="flex items-center gap-2 text-3xl font-bold text-white">
                  <Zap className="h-6 w-6 text-purple-400" />
                  20+
                </div>
                <div className="text-sm text-slate-500">funkció</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">0 Ft</div>
                <div className="text-sm text-slate-500">teljesen ingyenes</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-sm text-slate-500">online</div>
              </div>
            </div>
          </div>

          {/* Jobb oldal - Dashboard kép */}
          <div className="relative hidden lg:block animate-[fadeInUp_1s_ease-out_0.3s_both]">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-purple-600/20 to-blue-600/20 blur-2xl animate-pulse-slow" />
            <div className="relative rounded-xl border border-slate-700/50 overflow-hidden shadow-2xl transition-transform hover:scale-[1.02]">
              <img
                src="/dashboard.png"
                alt="Zentryx Dashboard"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
