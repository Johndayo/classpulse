import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export function TrendIndicator({ trend }: { trend: "improving" | "stable" | "declining" }) {
  if (trend === "improving")
    return <span className={cn("inline-flex items-center gap-1 text-xs font-medium text-pulse-green")}><TrendingUp className="w-3 h-3" /> Improving</span>;
  if (trend === "declining")
    return <span className={cn("inline-flex items-center gap-1 text-xs font-medium text-pulse-red")}><TrendingDown className="w-3 h-3" /> Declining</span>;
  return <span className={cn("inline-flex items-center gap-1 text-xs font-medium text-muted-foreground")}><Minus className="w-3 h-3" /> Stable</span>;
}
