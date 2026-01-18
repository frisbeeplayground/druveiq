import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TopicCard } from "@/components/topic-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Topic, UserProgress } from "@shared/schema";

const categories = ["All", "Data Structures", "Algorithms", "Patterns"];
const difficulties = ["All", "Easy", "Medium", "Hard"];

export default function TopicsPage() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  
  const { data: topics = [], isLoading: topicsLoading } = useQuery<Topic[]>({
    queryKey: ["/api/topics"],
  });
  
  const { data: progress = [], isLoading: progressLoading } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress"],
  });
  
  const progressMap = useMemo(() => 
    new Map(progress.map(p => [p.topicId, p])),
    [progress]
  );
  
  const filteredTopics = useMemo(() => {
    return topics.filter(topic => {
      const matchesSearch = topic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        topic.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || 
        topic.category === selectedCategory;
      
      const matchesDifficulty = selectedDifficulty === "All" ||
        topic.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
      
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [topics, searchQuery, selectedCategory, selectedDifficulty]);
  
  const handleStartTopic = (topicId: string) => {
    navigate("/");
  };
  
  const isLoading = topicsLoading || progressLoading;
  
  if (isLoading) {
    return (
      <div className="p-4 pb-20 space-y-4">
        <Skeleton className="h-10 w-full" />
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-8 w-20" />
          ))}
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="p-4 pb-20 space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Topics</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Explore DSA concepts for your learning journey
        </p>
      </div>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
          data-testid="input-search-topics"
        />
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
              data-testid={`button-category-${category.toLowerCase().replace(" ", "-")}`}
            >
              {category}
            </Button>
          ))}
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
          {difficulties.map(difficulty => (
            <Badge
              key={difficulty}
              variant={selectedDifficulty === difficulty ? "default" : "outline"}
              className={cn(
                "cursor-pointer whitespace-nowrap",
                selectedDifficulty === difficulty && "bg-primary"
              )}
              onClick={() => setSelectedDifficulty(difficulty)}
              data-testid={`badge-difficulty-${difficulty.toLowerCase()}`}
            >
              {difficulty}
            </Badge>
          ))}
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filteredTopics.length} topic{filteredTopics.length !== 1 ? "s" : ""} found
        </p>
        {(selectedCategory !== "All" || selectedDifficulty !== "All" || searchQuery) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
              setSelectedDifficulty("All");
            }}
            data-testid="button-clear-filters"
          >
            Clear filters
          </Button>
        )}
      </div>
      
      {filteredTopics.length > 0 ? (
        <div className="space-y-3">
          {filteredTopics.map(topic => (
            <TopicCard
              key={topic.id}
              topic={topic}
              progress={progressMap.get(topic.id)}
              onStart={handleStartTopic}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No topics match your search</p>
          <p className="text-sm text-muted-foreground mt-1">
            Try adjusting your filters or search query
          </p>
        </div>
      )}
    </div>
  );
}
