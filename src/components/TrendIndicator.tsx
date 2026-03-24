import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export function TrendIndicator({ trend, showLabel = true }: { trend: "improving" | "stable" | "declining"; showLabel?: boolean }) {
  if (trend === "improving")
    return (
      <span className={cn("inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-pulse-green/10 text-pulse-green")}>
        <TrendingUp className="w-3.5 h-3.5" />
        {showLabel && "Improving"}
      </span>
    );
  if (trend === "declining")
    return (
      <span className={cn("inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-pulse-red/10 text-pulse-red")}>
        <TrendingDown className="w-3.5 h-3.5" />
        {showLabel && "Declining"}
      </span>
    );
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground")}>
      <Minus className="w-3.5 h-3.5" />
      {showLabel && "Stable"}
    </span>
  );
}
