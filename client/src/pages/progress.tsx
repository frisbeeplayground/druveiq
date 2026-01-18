import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { StatsGrid } from "@/components/stats-card";
import { MasteryRing } from "@/components/mastery-ring";
import { SessionHistory } from "@/components/session-history";
import { TopicCardCompact } from "@/components/topic-card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocation } from "wouter";
import type { Topic, UserProgress, LearningSession, UserStats } from "@shared/schema";

export default function ProgressPage() {
  const [, navigate] = useLocation();
  
  const { data: stats, isLoading: statsLoading } = useQuery<UserStats>({
    queryKey: ["/api/stats"],
  });
  
  const { data: topics = [], isLoading: topicsLoading } = useQuery<Topic[]>({
    queryKey: ["/api/topics"],
  });
  
  const { data: progress = [], isLoading: progressLoading } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress"],
  });
  
  const { data: sessions = [], isLoading: sessionsLoading } = useQuery<LearningSession[]>({
    queryKey: ["/api/sessions/history"],
  });
  
  const progressMap = new Map(progress.map(p => [p.topicId, p]));
  
  const topicsWithProgress = topics
    .map(topic => ({
      topic,
      progress: progressMap.get(topic.id),
    }))
    .filter(({ progress }) => progress && progress.status !== "not_started")
    .sort((a, b) => (b.progress?.masteryScore ?? 0) - (a.progress?.masteryScore ?? 0));
  
  const isLoading = statsLoading || topicsLoading || progressLoading || sessionsLoading;
  
  if (isLoading) {
    return (
      <div className="p-4 pb-20 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <Skeleton className="h-6 w-32" />
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="p-4 pb-20 space-y-6">
      <div>
        <h1 className="text-2xl font-bold gradient-text">Your Progress</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Track your learning journey and mastery
        </p>
      </div>
      
      <StatsGrid
        streak={stats?.currentStreak ?? 0}
        completedTopics={stats?.completedTopics ?? 0}
        totalMinutes={stats?.totalMinutes ?? 0}
        avgMastery={stats?.avgMastery ?? 0}
      />
      
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Topic Mastery</h2>
        
        {topicsWithProgress.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {topicsWithProgress.map(({ topic, progress }) => (
              <Card 
                key={topic.id}
                className="p-4 flex flex-col items-center gap-3 hover-elevate active-elevate-2 cursor-pointer overflow-hidden"
                onClick={() => navigate("/")}
                data-testid={`card-mastery-${topic.id}`}
              >
                <MasteryRing score={progress?.masteryScore ?? 0} size="md" />
                <div className="text-center">
                  <h3 className="font-medium text-sm">{topic.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {progress?.totalAttempts ?? 0} sessions
                  </p>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-6 text-center">
            <p className="text-muted-foreground text-sm">
              No topics started yet
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Begin a learning session to track your progress
            </p>
          </Card>
        )}
      </div>
      
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Recent Sessions</h2>
        <SessionHistory 
          sessions={sessions} 
          topics={topics}
          maxItems={5}
        />
      </div>
      
      {topics.length > 0 && topicsWithProgress.length < topics.length && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Continue Learning</h2>
          <div className="space-y-2">
            {topics
              .filter(t => !progressMap.get(t.id) || progressMap.get(t.id)?.status === "not_started")
              .slice(0, 3)
              .map(topic => (
                <TopicCardCompact
                  key={topic.id}
                  topic={topic}
                  progress={progressMap.get(topic.id)}
                  onClick={() => navigate("/")}
                />
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
