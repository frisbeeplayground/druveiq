import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ModeBadge } from "@/components/mode-badge";
import { cn } from "@/lib/utils";
import { Clock, CheckCircle, XCircle } from "lucide-react";
import type { LearningSession, Topic, LearningMode } from "@shared/schema";

interface SessionItemProps {
  session: LearningSession;
  topic?: Topic;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

function formatDate(date: Date | string): string {
  const d = new Date(date);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function getPerformanceIndicator(correct: number, attempted: number) {
  if (attempted === 0) return null;
  const ratio = correct / attempted;
  
  if (ratio >= 0.8) {
    return <div className="w-2 h-2 rounded-full bg-chart-2" title="Great performance" />;
  }
  if (ratio >= 0.5) {
    return <div className="w-2 h-2 rounded-full bg-chart-4" title="Good performance" />;
  }
  return <div className="w-2 h-2 rounded-full bg-destructive" title="Needs improvement" />;
}

export function SessionItem({ session, topic }: SessionItemProps) {
  const duration = session.durationSeconds ?? 0;
  const correct = session.correctAnswers ?? 0;
  const attempted = session.questionsAttempted ?? 0;
  
  return (
    <Card className="p-3" data-testid={`session-item-${session.id}`}>
      <div className="flex items-center gap-3">
        {getPerformanceIndicator(correct, attempted)}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-sm truncate">
              {topic?.name ?? "Unknown Topic"}
            </h4>
            <ModeBadge mode={session.mode as LearningMode} size="sm" />
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
            <span>{formatDate(session.startedAt)}</span>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatDuration(duration)}
            </div>
            {attempted > 0 && (
              <div className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3 text-chart-2" />
                {correct}/{attempted}
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

interface SessionHistoryProps {
  sessions: LearningSession[];
  topics: Topic[];
  maxItems?: number;
}

export function SessionHistory({ sessions, topics, maxItems }: SessionHistoryProps) {
  const topicMap = new Map(topics.map(t => [t.id, t]));
  const displaySessions = maxItems ? sessions.slice(0, maxItems) : sessions;
  
  if (sessions.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="text-sm">No learning sessions yet</p>
        <p className="text-xs mt-1">Start a topic to begin tracking your progress</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-2">
      {displaySessions.map((session) => (
        <SessionItem 
          key={session.id} 
          session={session} 
          topic={topicMap.get(session.topicId)}
        />
      ))}
    </div>
  );
}
