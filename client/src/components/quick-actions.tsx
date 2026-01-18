import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RotateCcw, SkipForward, HelpCircle, Lightbulb, BookOpen } from "lucide-react";
import type { LearningMode } from "@shared/schema";

interface QuickActionProps {
  onAction: (action: string) => void;
  currentMode: LearningMode;
  disabled?: boolean;
}

export function QuickActions({ onAction, currentMode, disabled }: QuickActionProps) {
  const actions = [
    { id: "repeat", label: "Repeat", icon: RotateCcw },
    { id: "hint", label: "Hint", icon: Lightbulb },
    { id: "quiz", label: "Quiz Me", icon: HelpCircle },
    { id: "next", label: "Next", icon: SkipForward },
  ];
  
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {actions.map((action) => {
        const Icon = action.icon;
        const isActive = action.id === currentMode;
        
        return (
          <Button
            key={action.id}
            variant={isActive ? "default" : "outline"}
            size="sm"
            onClick={() => onAction(action.id)}
            disabled={disabled}
            className="gap-1.5"
            data-testid={`button-action-${action.id}`}
          >
            <Icon className="h-4 w-4" />
            {action.label}
          </Button>
        );
      })}
    </div>
  );
}

interface ModeSelectProps {
  currentMode: LearningMode;
  onModeChange: (mode: LearningMode) => void;
  disabled?: boolean;
}

export function ModeSelect({ currentMode, onModeChange, disabled }: ModeSelectProps) {
  const modes: { id: LearningMode; label: string; icon: typeof BookOpen }[] = [
    { id: "explain", label: "Explain", icon: BookOpen },
    { id: "hint", label: "Hints", icon: Lightbulb },
    { id: "quiz", label: "Quiz", icon: HelpCircle },
    { id: "revise", label: "Revise", icon: RotateCcw },
  ];
  
  return (
    <div className="flex items-center gap-1 p-1 rounded-md bg-muted">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isActive = mode.id === currentMode;
        
        return (
          <Button
            key={mode.id}
            variant={isActive ? "default" : "ghost"}
            size="sm"
            onClick={() => onModeChange(mode.id)}
            disabled={disabled}
            className={cn(
              "gap-1 flex-1",
              !isActive && "text-muted-foreground"
            )}
            data-testid={`button-mode-${mode.id}`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{mode.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
