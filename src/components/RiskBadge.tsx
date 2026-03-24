import { RiskLevel, getRiskBadgeClass } from "@/data/mockData";
import { cn } from "@/lib/utils";

export function RiskBadge({ risk, className }: { risk: RiskLevel; className?: string }) {
  return (
    <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold", getRiskBadgeClass(risk), className)}>
      {risk}
    </span>
  );
}
