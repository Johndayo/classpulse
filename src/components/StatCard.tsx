import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  subtitle?: string;
  className?: string;
  highlight?: boolean;
}

export function StatCard({ title, value, icon, subtitle, className, highlight }: StatCardProps) {
  return (
    <div className={cn(
      "rounded-xl border p-5 flex flex-col gap-1.5 transition-shadow",
      highlight ? "bg-primary/5 border-primary/20 shadow-sm" : "bg-card",
      className
    )}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{title}</p>
        {icon && <div className={cn(highlight ? "text-primary" : "text-muted-foreground/50")}>{icon}</div>}
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
