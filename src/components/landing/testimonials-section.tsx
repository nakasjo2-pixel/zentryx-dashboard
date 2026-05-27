"use client";

import { ScrollAnimate } from "@/components/scroll-animate";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "KristófGaming",
    role: "Szerver tulajdonos",
    avatar: "K",
    color: "from-purple-500 to-blue-500",
    text: "Végre egy magyar bot ami tényleg mindent tud! A ticket rendszer és a leveling tökéletesen működik, a csapatom imádja.",
    stars: 5,
  },
  {
    name: "DarkWolf",
    role: "Community Manager",
    avatar: "D",
    color: "from-blue-500 to-cyan-500",
    text: "Az auto-mod és anti-raid funkció megmentette a szerverünket egy raid támadástól. 10/10 ajánlom mindenkinek!",
    stars: 5,
  },
  {
    name: "PixelArt Studio",
    role: "Creator közösség",
    avatar: "P",
    color: "from-pink-500 to-purple-500",
    text: "A welcome rendszer és a reaction role-ok beállítása 5 perc volt. Előtte 3 különböző botot használtunk, most elég a Zentryx.",
    stars: 5,
  },
  {
    name: "HunGamers",
    role: "Gaming közösség",
    avatar: "H",
    color: "from-green-500 to-emerald-500",
    text: "A giveaway rendszer és a szintrendszer hatalmas engagement növekedést hozott. A tagok aktívabbak mint valaha!",
    stars: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div>
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-4xl font-bold text-white lg:text-5xl">
              Vélemények
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-400">
              Mit mondanak rólunk
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial, i) => (
            <ScrollAnimate key={testimonial.name} delay={i * 100} direction={i % 2 === 0 ? "left" : "right"}>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all hover:border-purple-500/30 hover:-translate-y-1">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.stars }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="mb-6 text-slate-300">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.color} text-sm font-bold text-white`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-medium text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  );
}
