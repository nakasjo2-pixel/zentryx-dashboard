"use client";

import { useLanguage } from "@/contexts/language-context";
import {
  MessageSquare,
  Ticket,
  FileText,
  Mail,
  Shield,
  Bot,
  BarChart3,
  CreditCard,
  Clock,
} from "lucide-react";
import { TranslationKey } from "@/lib/translations";
import { ScrollAnimate } from "@/components/scroll-animate";

const features: Array<{
  icon: typeof MessageSquare;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  status: string;
}> = [
  {
    icon: MessageSquare,
    titleKey: "feature_welcome_title",
    descKey: "feature_welcome_desc",
    status: "available",
  },
  {
    icon: Ticket,
    titleKey: "feature_ticket_title",
    descKey: "feature_ticket_desc",
    status: "available",
  },
  {
    icon: FileText,
    titleKey: "feature_logs_title",
    descKey: "feature_logs_desc",
    status: "available",
  },
  {
    icon: Mail,
    titleKey: "feature_embed_title",
    descKey: "feature_embed_desc",
    status: "available",
  },
  {
    icon: Shield,
    titleKey: "feature_autorole_title",
    descKey: "feature_autorole_desc",
    status: "available",
  },
  {
    icon: Bot,
    titleKey: "feature_ai_ticket_title",
    descKey: "feature_ai_ticket_desc",
    status: "coming-soon",
  },
  {
    icon: BarChart3,
    titleKey: "feature_analytics_title",
    descKey: "feature_analytics_desc",
    status: "coming-soon",
  },
  {
    icon: CreditCard,
    titleKey: "feature_paid_roles_title",
    descKey: "feature_paid_roles_desc",
    status: "coming-soon",
  },
];

export function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section className="relative px-6 py-16 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-1.5 text-sm font-medium text-purple-300 mb-6">
            <span>Funkciók</span>
          </div>
          <h2 className="mb-4 text-4xl font-black text-white lg:text-6xl">
            {t("landing_features_title")}
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-slate-400">
            {t("landing_features_subtitle")}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <ScrollAnimate key={feature.titleKey} delay={index * 80} direction={index % 2 === 0 ? "up" : "scale"}>
              <div
                className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-sm transition-all hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-2"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="relative space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/20 transition-transform group-hover:scale-110">
                      <Icon className="h-7 w-7 text-purple-400" />
                    </div>
                    {feature.status === "coming-soon" && (
                      <div className="flex items-center gap-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 px-2.5 py-1 text-xs font-medium text-blue-400">
                        <Clock className="h-3 w-3" />
                        {t("coming_soon")}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="mb-2 text-lg font-bold text-white">{t(feature.titleKey)}</h3>
                    <p className="text-sm leading-relaxed text-slate-400">{t(feature.descKey)}</p>
                  </div>
                </div>
              </div>
              </ScrollAnimate>
            );
          })}
        </div>
      </div>
    </section>
  );
}
