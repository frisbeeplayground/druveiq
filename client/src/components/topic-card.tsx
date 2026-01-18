import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MasteryBar } from "@/components/mastery-ring";
import { cn } from "@/lib/utils";
import { Clock, Play, CheckCircle } from "lucide-react";
import type { Topic, UserProgress } from "@shared/schema";

interface TopicCardProps {
  topic: Topic;
  progress?: UserProgress;
  onStart: (topicId: string) => void;
}

function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case "easy": return "bg-chart-2/10 text-chart-2 border-chart-2/30";
    case "medium": return "bg-chart-4/10 text-chart-4 border-chart-4/30";
    case "hard": return "bg-destructive/10 text-destructive border-destructive/30";
    default: return "bg-muted text-muted-foreground";
  }
}

function getStatusBadge(status?: string) {
  switch (status) {
    case "mastered":
      return (
        <Badge variant="outline" className="bg-chart-2/10 text-chart-2 border-chart-2/30 gap-1">
          <CheckCircle className="h-3 w-3" />
          Mastered
        </Badge>
      );
    case "in_progress":
      return (
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
          In Progress
        </Badge>
      );
    default:
      return (
        <Badge variant="outline" className="text-muted-foreground">
          Not Started
        </Badge>
      );
  }
}

export function TopicCard({ topic, progress, onStart }: TopicCardProps) {
  const masteryScore = progress?.masteryScore ?? 0;
  const status = progress?.status ?? "not_started";
  
  return (
    <Card className="p-4 hover-elevate active-elevate-2 cursor-pointer transition-all" data-testid={`card-topic-${topic.id}`}>
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-base leading-tight truncate">
              {topic.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {topic.description}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge 
              variant="outline" 
              className={cn("text-xs capitalize", getDifficultyColor(topic.difficulty))}
            >
              {topic.difficulty}
            </Badge>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{topic.estimatedMinutes} min</span>
          </div>
          {getStatusBadge(status)}
        </div>
        
        {status !== "not_started" && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Mastery</span>
              <span className="font-mono font-medium">{masteryScore}%</span>
            </div>
            <MasteryBar score={masteryScore} />
          </div>
        )}
        
        <Button 
          onClick={() => onStart(topic.id)} 
          className="w-full mt-1"
          variant={status === "not_started" ? "default" : "secondary"}
          data-testid={`button-start-${topic.id}`}
        >
          <Play className="h-4 w-4 mr-2" />
          {status === "not_started" ? "Start Learning" : "Continue"}
        </Button>
      </div>
    </Card>
  );
}

export function TopicCardCompact({ 
  topic, 
  progress,
  onClick 
}: { 
  topic: Topic; 
  progress?: UserProgress;
  onClick: () => void;
}) {
  const masteryScore = progress?.masteryScore ?? 0;
  
  return (
    <Card 
      className="p-3 hover-elevate active-elevate-2 cursor-pointer" 
      onClick={onClick}
      data-testid={`card-topic-compact-${topic.id}`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-sm truncate">{topic.name}</h4>
          <div className="flex items-center gap-2 mt-1">
            <Badge 
              variant="outline" 
              className={cn("text-xs capitalize", getDifficultyColor(topic.difficulty))}
            >
              {topic.difficulty}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {topic.estimatedMinutes} min
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="font-mono text-lg font-bold">{masteryScore}%</span>
          <MasteryBar score={masteryScore} className="w-16 mt-1" />
        </div>
      </div>
    </Card>
  );
}
