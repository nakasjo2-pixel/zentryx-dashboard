import { CheckCircle2, XCircle, Clock } from "lucide-react";

interface StatusBadgeProps {
  status: "online" | "offline" | "pending";
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const config = {
    online: {
      icon: CheckCircle2,
      color: "text-green-500",
      bg: "bg-green-500/10",
      label: label || "Connected",
    },
    offline: {
      icon: XCircle,
      color: "text-red-500",
      bg: "bg-red-500/10",
      label: label || "Offline",
    },
    pending: {
      icon: Clock,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
      label: label || "Pending",
    },
  };

  const { icon: Icon, color, bg, label: displayLabel } = config[status];

  return (
    <div className={`inline-flex items-center gap-2 rounded-full ${bg} px-3 py-1.5`}>
      <Icon className={`h-4 w-4 ${color}`} />
      <span className={`text-sm font-medium ${color}`}>{displayLabel}</span>
    </div>
  );
}
