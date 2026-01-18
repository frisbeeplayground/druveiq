import { cn } from "@/lib/utils";
import type { VoiceState } from "@shared/schema";

interface VoiceWaveformProps {
  state: VoiceState;
  className?: string;
}

export function VoiceWaveform({ state, className }: VoiceWaveformProps) {
  const bars = 12;
  const isActive = state === "listening" || state === "speaking";
  
  return (
    <div className={cn("flex items-center justify-center gap-1", className)}>
      {Array.from({ length: bars }).map((_, i) => {
        const delay = i * 0.08;
        const baseHeight = state === "speaking" 
          ? Math.random() * 24 + 16 
          : state === "listening" 
            ? Math.random() * 12 + 8 
            : 4;
        
        return (
          <div
            key={i}
            className={cn(
              "w-1 rounded-full transition-all duration-200",
              state === "speaking" && "bg-primary",
              state === "listening" && "bg-primary/70",
              state === "thinking" && "bg-muted-foreground/50",
              state === "idle" && "bg-muted-foreground/30"
            )}
            style={{
              height: isActive ? `${baseHeight}px` : "4px",
              animation: isActive ? `waveform 0.8s ease-in-out infinite ${delay}s` : "none",
            }}
          />
        );
      })}
    </div>
  );
}

export function VoicePulse({ state }: { state: VoiceState }) {
  if (state === "idle") return null;
  
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div 
        className={cn(
          "w-32 h-32 rounded-full opacity-20",
          state === "listening" && "bg-primary animate-pulse-ring",
          state === "speaking" && "bg-primary animate-pulse",
          state === "thinking" && "bg-muted-foreground animate-pulse"
        )}
      />
      <div 
        className={cn(
          "absolute w-24 h-24 rounded-full opacity-30",
          state === "listening" && "bg-primary animate-pulse",
          state === "speaking" && "bg-primary animate-pulse-ring",
          state === "thinking" && "bg-muted-foreground animate-pulse-ring"
        )}
        style={{ animationDelay: "0.2s" }}
      />
    </div>
  );
}
