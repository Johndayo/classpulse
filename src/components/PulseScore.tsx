import { cn } from "@/lib/utils";

interface PulseScoreProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

function getScoreColor(score: number) {
  if (score >= 75) return "text-pulse-green";
  if (score >= 60) return "text-pulse-yellow";
  if (score >= 45) return "text-pulse-orange";
  return "text-pulse-red";
}

export function PulseScore({ score, size = "md" }: PulseScoreProps) {
  const sizes = {
    sm: "w-10 h-10 text-sm",
    md: "w-16 h-16 text-xl",
    lg: "w-24 h-24 text-3xl",
  };

  return (
    <div className={cn("rounded-full border-4 flex items-center justify-center font-bold", sizes[size], getScoreColor(score))}
      style={{ borderColor: "currentColor" }}>
      {score}
    </div>
  );
}
