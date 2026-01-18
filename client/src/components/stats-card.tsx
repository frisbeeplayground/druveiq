import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Flame, BookCheck, Clock, Target } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: typeof Flame;
  trend?: "up" | "down" | "neutral";
  className?: string;
}

export function StatCard({ label, value, icon: Icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn("p-4", className)}>
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-md bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-2xl font-mono font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </div>
    </Card>
  );
}

interface StatsGridProps {
  streak: number;
  completedTopics: number;
  totalMinutes: number;
  avgMastery: number;
}

export function StatsGrid({ streak, completedTopics, totalMinutes, avgMastery }: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <StatCard
        label="Day Streak"
        value={streak}
        icon={Flame}
      />
      <StatCard
        label="Topics Done"
        value={completedTopics}
        icon={BookCheck}
      />
      <StatCard
        label="Total Minutes"
        value={totalMinutes}
        icon={Clock}
      />
      <StatCard
        label="Avg Mastery"
        value={`${avgMastery}%`}
        icon={Target}
      />
    </div>
  );
}
