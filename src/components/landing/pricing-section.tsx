"use client";

import { useLanguage } from "@/contexts/language-context";
import { Check, Crown, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TranslationKey } from "@/lib/translations";

const plans: Array<{
  nameKey: TranslationKey;
  price: string;
  descKey: TranslationKey;
  icon: typeof Zap;
  featureKeys: TranslationKey[];
  ctaKey: TranslationKey;
  highlighted: boolean;
}> = [
  {
    nameKey: "landing_pricing_free",
    price: "$0",
    descKey: "landing_pricing_free_desc",
    icon: Zap,
    featureKeys: [
      "pricing_free_f1",
      "pricing_free_f2",
      "pricing_free_f3",
      "pricing_free_f4",
      "pricing_free_f5",
      "pricing_free_f6",
    ],
    ctaKey: "get_started",
    highlighted: false,
  },
  {
    nameKey: "landing_pricing_pro",
    price: "$4.99/mo",
    descKey: "landing_pricing_pro_desc",
    icon: Crown,
    featureKeys: [
      "pricing_pro_f1",
      "pricing_pro_f2",
      "pricing_pro_f3",
      "pricing_pro_f4",
      "pricing_pro_f5",
      "pricing_pro_f6",
    ],
    ctaKey: "coming_soon",
    highlighted: true,
  },
  {
    nameKey: "landing_pricing_community",
    price: "$14.99/mo",
    descKey: "landing_pricing_community_desc",
    icon: Users,
    featureKeys: [
      "pricing_community_f1",
      "pricing_community_f2",
      "pricing_community_f3",
      "pricing_community_f4",
      "pricing_community_f5",
      "pricing_community_f6",
    ],
    ctaKey: "coming_soon",
    highlighted: false,
  },
];

export function PricingSection() {
  const { t } = useLanguage();

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white lg:text-5xl">
            {t("landing_pricing_title")}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            {t("landing_pricing_subtitle")}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.nameKey}
                className={`relative overflow-hidden rounded-3xl border p-8 ${
                  plan.highlighted
                    ? "border-purple-500 bg-gradient-to-b from-purple-500/10 to-transparent"
                    : "border-slate-800 bg-slate-900/50"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute right-8 top-8 rounded-full bg-purple-500 px-3 py-1 text-xs font-medium text-white">
                    {t("landing_pricing_popular")}
                  </div>
                )}

                <div className="mb-6">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10">
                    <Icon className="h-7 w-7 text-purple-400" />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-white">{t(plan.nameKey)}</h3>
                  <p className="text-slate-400">{t(plan.descKey)}</p>
                </div>

                <div className="mb-8">
                  <div className="text-4xl font-bold text-white">{plan.price}</div>
                </div>

                <ul className="mb-8 space-y-4">
                  {plan.featureKeys.map((featureKey) => (
                    <li key={featureKey} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-purple-500/10">
                        <Check className="h-3.5 w-3.5 text-purple-400" />
                      </div>
                      <span className="text-slate-300">{t(featureKey)}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.highlighted ? "default" : "outline"}
                  className={`w-full ${plan.highlighted ? "bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600" : ""}`}
                  disabled={plan.ctaKey === "coming_soon"}
                  onClick={() => {
                    if (plan.ctaKey !== "coming_soon") {
                      window.location.href = "/api/auth/signin/discord";
                    }
                  }}
                >
                  {t(plan.ctaKey)}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
