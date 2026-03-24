import { cn } from "@/lib/utils";

interface PulseScoreProps {
  score: number;
  size?: "sm" | "md" | "lg" | "xl";
  showLabel?: boolean;
}

function getScoreColor(score: number) {
  if (score >= 75) return { text: "text-pulse-green", border: "border-pulse-green", bg: "bg-pulse-green/10" };
  if (score >= 60) return { text: "text-pulse-yellow", border: "border-pulse-yellow", bg: "bg-pulse-yellow/10" };
  if (score >= 45) return { text: "text-pulse-orange", border: "border-pulse-orange", bg: "bg-pulse-orange/10" };
  return { text: "text-pulse-red", border: "border-pulse-red", bg: "bg-pulse-red/10" };
}

function getScoreLabel(score: number) {
  if (score >= 75) return "On Track";
  if (score >= 55) return "Monitor";
  if (score >= 35) return "At Risk";
  return "Critical";
}

export function PulseScore({ score, size = "md", showLabel = false }: PulseScoreProps) {
  const colors = getScoreColor(score);

  const sizes = {
    sm: "w-10 h-10 text-sm border-2",
    md: "w-16 h-16 text-xl border-[3px]",
    lg: "w-20 h-20 text-2xl border-4",
    xl: "w-28 h-28 text-4xl border-4",
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={cn(
          "rounded-full flex items-center justify-center font-bold",
          sizes[size],
          colors.text,
          colors.border,
          colors.bg
        )}
      >
        {score}
      </div>
      {showLabel && (
        <span className={cn("text-xs font-semibold uppercase tracking-wide", colors.text)}>
          {getScoreLabel(score)}
        </span>
      )}
    </div>
  );
}
