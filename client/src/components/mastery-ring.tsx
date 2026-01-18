import { cn } from "@/lib/utils";

interface MasteryRingProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

function getMasteryColor(score: number) {
  if (score >= 76) return { bg: "text-chart-2", fill: "stroke-chart-2" };
  if (score >= 51) return { bg: "text-chart-4", fill: "stroke-chart-4" };
  if (score >= 26) return { bg: "text-chart-4", fill: "stroke-chart-4" };
  return { bg: "text-destructive", fill: "stroke-destructive" };
}

function getMasteryLabel(score: number) {
  if (score >= 76) return "Mastered";
  if (score >= 51) return "Proficient";
  if (score >= 26) return "Learning";
  return "Beginner";
}

export function MasteryRing({ score, size = "md", showLabel = true, className }: MasteryRingProps) {
  const { fill } = getMasteryColor(score);
  
  const dimensions = {
    sm: { size: 48, stroke: 4, fontSize: "text-sm" },
    md: { size: 72, stroke: 5, fontSize: "text-lg" },
    lg: { size: 96, stroke: 6, fontSize: "text-2xl" },
  };
  
  const { size: dim, stroke, fontSize } = dimensions[size];
  const radius = (dim - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const offset = circumference - progress;
  
  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <div className="relative" style={{ width: dim, height: dim }}>
        <svg className="transform -rotate-90" width={dim} height={dim}>
          <circle
            className="stroke-muted"
            strokeWidth={stroke}
            fill="none"
            r={radius}
            cx={dim / 2}
            cy={dim / 2}
          />
          <circle
            className={cn(fill, "transition-all duration-500 ease-out")}
            strokeWidth={stroke}
            fill="none"
            r={radius}
            cx={dim / 2}
            cy={dim / 2}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn("font-mono font-bold", fontSize)}>
            {score}%
          </span>
        </div>
      </div>
      {showLabel && (
        <span className="text-xs text-muted-foreground font-medium">
          {getMasteryLabel(score)}
        </span>
      )}
    </div>
  );
}

export function MasteryBar({ score, className }: { score: number; className?: string }) {
  const { fill } = getMasteryColor(score);
  
  return (
    <div className={cn("w-full", className)}>
      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-500 ease-out", 
            score >= 76 ? "bg-chart-2" :
            score >= 51 ? "bg-chart-4" :
            score >= 26 ? "bg-chart-4" :
            "bg-destructive"
          )}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}
