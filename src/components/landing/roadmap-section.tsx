"use client";

import { useLanguage } from "@/contexts/language-context";
import { Check, Clock, Loader2 } from "lucide-react";
import { TranslationKey } from "@/lib/translations";

const roadmapItems: Array<{
  titleKey: TranslationKey;
  descKey: TranslationKey;
  status: "completed" | "in-progress" | "planned";
}> = [
  {
    titleKey: "roadmap_mvp_title",
    descKey: "roadmap_mvp_desc",
    status: "completed",
  },
  {
    titleKey: "roadmap_ticket_title",
    descKey: "roadmap_ticket_desc",
    status: "completed",
  },
  {
    titleKey: "roadmap_embed_title",
    descKey: "roadmap_embed_desc",
    status: "completed",
  },
  {
    titleKey: "roadmap_ai_title",
    descKey: "roadmap_ai_desc",
    status: "in-progress",
  },
  {
    titleKey: "roadmap_analytics_title",
    descKey: "roadmap_analytics_desc",
    status: "planned",
  },
  {
    titleKey: "roadmap_paid_title",
    descKey: "roadmap_paid_desc",
    status: "planned",
  },
];

export function RoadmapSection() {
  const { t } = useLanguage();

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white lg:text-5xl">{t("landing_roadmap_title")}</h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            {t("landing_roadmap_subtitle")}
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 h-full w-0.5 bg-slate-800" />

          <div className="space-y-8">
            {roadmapItems.map((item) => (
              <div key={item.titleKey} className="relative flex items-start gap-8">
                {/* Status Badge */}
                <div className="relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900">
                  {item.status === "completed" && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
                      <Check className="h-5 w-5 text-green-500" />
                    </div>
                  )}
                  {item.status === "in-progress" && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
                      <Loader2 className="h-5 w-5 animate-spin text-blue-500" />
                    </div>
                  )}
                  {item.status === "planned" && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10">
                      <Clock className="h-5 w-5 text-purple-500" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="mb-2 text-xl font-semibold text-white">{t(item.titleKey)}</h3>
                      <p className="text-slate-400">{t(item.descKey)}</p>
                    </div>
                    <div>
                      {item.status === "completed" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-500">
                          <Check className="h-3 w-3" />
                          {t("landing_roadmap_completed")}
                        </span>
                      )}
                      {item.status === "in-progress" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-500">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          {t("landing_roadmap_in_progress")}
                        </span>
                      )}
                      {item.status === "planned" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-500">
                          <Clock className="h-3 w-3" />
                          {t("landing_roadmap_planned")}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
