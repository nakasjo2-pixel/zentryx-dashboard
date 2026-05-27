"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { ChevronDown } from "lucide-react";
import { TranslationKey } from "@/lib/translations";

const faqs: Array<{ questionKey: TranslationKey; answerKey: TranslationKey }> = [
  { questionKey: "faq_q1", answerKey: "faq_a1" },
  { questionKey: "faq_q2", answerKey: "faq_a2" },
  { questionKey: "faq_q3", answerKey: "faq_a3" },
  { questionKey: "faq_q4", answerKey: "faq_a4" },
  { questionKey: "faq_q5", answerKey: "faq_a5" },
  { questionKey: "faq_q6", answerKey: "faq_a6" },
];

export function FAQSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white lg:text-5xl">
            {t("landing_faq_title")}
          </h2>
          <p className="text-lg text-slate-400">{t("landing_faq_subtitle")}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-slate-800/50"
              >
                <span className="text-lg font-semibold text-white">{t(faq.questionKey)}</span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-slate-400 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="border-t border-slate-800 px-6 pb-6 pt-4">
                  <p className="leading-relaxed text-slate-400">{t(faq.answerKey)}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
