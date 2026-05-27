"use client";

import { useLanguage } from "@/contexts/language-context";
import { LogIn, Server, Settings, Zap } from "lucide-react";
import { TranslationKey } from "@/lib/translations";

const steps: Array<{
  icon: typeof LogIn;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  number: string;
}> = [
  {
    icon: LogIn,
    titleKey: "landing_how_step1_title",
    descKey: "landing_how_step1_desc",
    number: "01",
  },
  {
    icon: Server,
    titleKey: "landing_how_step2_title",
    descKey: "landing_how_step2_desc",
    number: "02",
  },
  {
    icon: Settings,
    titleKey: "landing_how_step3_title",
    descKey: "landing_how_step3_desc",
    number: "03",
  },
  {
    icon: Zap,
    titleKey: "landing_how_step4_title",
    descKey: "landing_how_step4_desc",
    number: "04",
  },
];

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white lg:text-5xl">{t("landing_how_title")}</h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            {t("landing_how_subtitle")}
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-8 top-16 hidden h-[calc(100%-8rem)] w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-purple-500 lg:block" />

          <div className="space-y-12">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative flex items-start gap-8">
                  {/* Number Badge */}
                  <div className="relative flex-shrink-0">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-2xl font-bold text-purple-400">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-900/50 p-8 backdrop-blur-sm">
                    <div className="flex items-start gap-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10">
                        <Icon className="h-7 w-7 text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-2 text-2xl font-semibold text-white">{t(step.titleKey)}</h3>
                        <p className="text-lg text-slate-400">{t(step.descKey)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
