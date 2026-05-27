"use client";

import { useLanguage } from "@/contexts/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon, Lock, Clock } from "lucide-react";
import Link from "next/link";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  status?: "enabled" | "disabled" | "coming-soon" | "pro";
  href?: string;
  actionLabel?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  status,
  href,
  actionLabel,
}: FeatureCardProps) {
  const { t } = useLanguage();

  const statusConfig = {
    enabled: {
      label: t("enabled"),
      className: "bg-green-500/10 text-green-500",
      icon: null,
    },
    disabled: {
      label: t("not_configured"),
      className: "bg-muted text-muted-foreground",
      icon: null,
    },
    "coming-soon": {
      label: t("coming_soon"),
      className: "bg-blue-500/10 text-blue-500",
      icon: Clock,
    },
    pro: {
      label: t("pro"),
      className: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
      icon: Lock,
    },
  };

  const statusInfo = status ? statusConfig[status] : null;
  const isClickable = href && status !== "coming-soon" && status !== "pro";
  const defaultActionLabel = actionLabel || t("configure");

  const content = (
    <Card
      className={`group relative overflow-hidden border bg-card transition-all ${
        isClickable
          ? "cursor-pointer hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
          : "opacity-75"
      }`}
    >
      <div className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="h-6 w-6 text-primary" />
          </div>

          {statusInfo && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${statusInfo.className}`}
            >
              {statusInfo.icon && <statusInfo.icon className="h-3 w-3" />}
              <span>{statusInfo.label}</span>
            </div>
          )}
        </div>

        <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
        <p className="mb-4 text-sm text-muted-foreground">{description}</p>

        {isClickable && (
          <Button variant="ghost" size="sm" className="group-hover:text-primary">
            {defaultActionLabel}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        )}
      </div>
    </Card>
  );

  if (isClickable) {
    return <Link href={href!}>{content}</Link>;
  }

  return content;
}
