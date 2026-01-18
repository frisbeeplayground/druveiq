import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { BookOpen, Lightbulb, HelpCircle, RotateCcw, Zap } from "lucide-react";
import type { LearningMode } from "@shared/schema";

interface ModeBadgeProps {
  mode: LearningMode;
  size?: "sm" | "md";
  className?: string;
}

const modeConfig: Record<LearningMode, {
  label: string;
  icon: typeof BookOpen;
  variant: "default" | "secondary" | "outline";
}> = {
  explain: {
    label: "Explain",
    icon: BookOpen,
    variant: "default",
  },
  hint: {
    label: "Hint",
    icon: Lightbulb,
    variant: "secondary",
  },
  quiz: {
    label: "Quiz",
    icon: HelpCircle,
    variant: "default",
  },
  revise: {
    label: "Revise",
    icon: RotateCcw,
    variant: "secondary",
  },
  challenge: {
    label: "Challenge",
    icon: Zap,
    variant: "default",
  },
};

export function ModeBadge({ mode, size = "md", className }: ModeBadgeProps) {
  const config = modeConfig[mode];
  const Icon = config.icon;
  
  return (
    <Badge 
      variant={config.variant}
      className={cn(
        "gap-1",
        size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1",
        className
      )}
    >
      <Icon className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />
      {config.label}
    </Badge>
  );
}
