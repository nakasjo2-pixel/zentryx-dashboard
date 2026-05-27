"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, Check, Crown, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface BillingProps {
  serverId: string;
  currentPlan: string;
  status: string;
  currentPeriodEnd: string | null;
}

const PRO_FEATURES = [
  "Minden Free feature",
  "Prioritás support",
  "Egyedi branding",
  "Korlátlan szerver",
  "API hozzáférés",
  "White-label opció",
];

export function Billing({ serverId, currentPlan, status, currentPeriodEnd }: BillingProps) {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const isPro = currentPlan === "pro" && status === "active";

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guildId: serverId }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error(data.error || t("save_error"));
      }
    } catch {
      toast.error(t("save_error"));
    } finally {
      setLoading(false);
    }
  };

  const handleManage = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guildId: serverId }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error(data.error || t("save_error"));
      }
    } catch {
      toast.error(t("save_error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-slate-800 bg-slate-900/50 p-6">
      <div className="flex items-center gap-3 mb-6">
        <CreditCard className="h-6 w-6 text-purple-400" />
        <h2 className="text-xl font-semibold text-white">{t("billing")}</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Free Plan */}
        <div className={`rounded-xl border p-6 ${!isPro ? "border-purple-500 bg-purple-500/5" : "border-slate-700"}`}>
          <h3 className="text-lg font-bold text-white">Free</h3>
          <p className="mt-1 text-3xl font-bold text-white">€0<span className="text-sm text-slate-400">/hó</span></p>
          <ul className="mt-4 space-y-2">
            {["Minden funkció", "Welcome rendszer", "Ticket rendszer", "Leveling", "Giveaways", "Analytics", "Auto Roles", "Korlátlan command"].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                <Check className="h-4 w-4 text-green-400" />
                {f}
              </li>
            ))}
          </ul>
          {!isPro && (
            <div className="mt-4 rounded-lg bg-purple-500/10 px-3 py-2 text-center text-sm font-medium text-purple-400">
              {t("current_plan")}
            </div>
          )}
        </div>

        {/* Pro Plan */}
        <div className={`rounded-xl border p-6 ${isPro ? "border-purple-500 bg-purple-500/5" : "border-slate-700"}`}>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-white">Pro</h3>
            <Crown className="h-5 w-5 text-yellow-400" />
          </div>
          <p className="mt-1 text-3xl font-bold text-white">€4.99<span className="text-sm text-slate-400">/hó</span></p>
          <ul className="mt-4 space-y-2">
            {PRO_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                <Check className="h-4 w-4 text-green-400" />
                {f}
              </li>
            ))}
          </ul>

          <Button
            disabled
            className="mt-4 w-full bg-slate-700 text-slate-400 cursor-not-allowed"
          >
            Hamarosan
          </Button>
        </div>
      </div>
    </Card>
  );
}
