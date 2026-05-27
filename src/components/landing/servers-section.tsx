"use client";

import { ScrollAnimate } from "@/components/scroll-animate";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const partnerServers = [
  { name: "Zentryx Community", members: "Hivatalos", color: "from-purple-500 to-blue-500" },
  { name: "A te szervered?", members: "Partnerség", color: "from-slate-600 to-slate-500" },
  { name: "Csatlakozz!", members: "Discord ticket", color: "from-slate-600 to-slate-500" },
  { name: "Zentryx Community", members: "Hivatalos", color: "from-purple-500 to-blue-500" },
  { name: "A te szervered?", members: "Partnerség", color: "from-slate-600 to-slate-500" },
  { name: "Csatlakozz!", members: "Discord ticket", color: "from-slate-600 to-slate-500" },
  { name: "Zentryx Community", members: "Hivatalos", color: "from-purple-500 to-blue-500" },
  { name: "A te szervered?", members: "Partnerség", color: "from-slate-600 to-slate-500" },
];

export function ServersSection() {
  return (
    <section className="px-6 py-24 border-t border-slate-800/50">
      <div className="mx-auto max-w-7xl">
        <ScrollAnimate>
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              Szerverek akik minket választottak
            </h2>
            <p className="text-slate-400">
              Partnerség? Nyiss ticketet a Discord szerverünkön!
            </p>
          </div>
        </ScrollAnimate>

        {/* Infinite scroll marquee */}
        <div className="relative overflow-hidden py-4">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee gap-6 w-max">
            {[...partnerServers, ...partnerServers].map((server, i) => (
              <div
                key={`${server.name}-${i}`}
                className="flex-shrink-0 flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 px-6 py-4 backdrop-blur-sm"
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${server.color} text-sm font-bold text-white`}>
                  {server.name[0]}
                </div>
                <div>
                  <p className="font-medium text-white whitespace-nowrap">{server.name}</p>
                  <p className="text-xs text-slate-400">{server.members} tag</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ScrollAnimate delay={200}>
          <div className="mt-8 text-center">
            <Link
              href="https://discord.gg/CC44U6Y3RW"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-6 py-3 text-sm font-medium text-purple-300 transition-all hover:bg-purple-500/20 hover:scale-105"
            >
              Partnerség kötése
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
}
