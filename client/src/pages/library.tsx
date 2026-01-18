import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, FileText, Link as LinkIcon, FileType, Clock, Play, Loader2, BookOpen } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import type { UserContent, Topic } from "@shared/schema";

const contentTypeIcons: Record<string, typeof FileText> = {
  pdf: FileText,
  link: LinkIcon,
  text: FileType,
};

const categoryGradients: Record<string, string> = {
  "Data Structures": "gradient-primary",
  "Algorithms": "gradient-coral",
  "DBMS": "gradient-amber",
  "Design Patterns": "gradient-teal",
  "System Design": "gradient-pink",
  "Programming": "gradient-teal",
  "Business": "gradient-amber",
  "Science": "gradient-pink",
  "Patterns": "gradient-teal",
  "General": "gradient-primary",
};

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: userContent, isLoading: contentLoading } = useQuery<UserContent[]>({
    queryKey: ["/api/content"],
  });

  const { data: topics, isLoading: topicsLoading } = useQuery<Topic[]>({
    queryKey: ["/api/topics"],
  });

  const isLoading = contentLoading || topicsLoading;

  const allItems = [
    ...(topics?.map(t => ({ ...t, itemType: "topic" as const })) || []),
    ...(userContent?.map(c => ({ ...c, itemType: "content" as const })) || []),
  ];

  const categories = Array.from(new Set(allItems.map(item => item.category)));

  const filteredItems = allItems.filter(item => {
    const displayTitle = item.itemType === "content" 
      ? (item as UserContent).title 
      : (item as Topic).name;
    const matchesSearch = !searchQuery || 
      displayTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-4 space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold gradient-text">Your Library</h1>
        <p className="text-muted-foreground">All your learning content in one place</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search your content..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          data-testid="input-search-library"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        <Button
          variant={selectedCategory === null ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory(null)}
          className={cn(
            "rounded-full whitespace-nowrap",
            selectedCategory === null && "gradient-primary border-0"
          )}
          data-testid="button-category-all"
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "rounded-full whitespace-nowrap",
              selectedCategory === category && categoryGradients[category]
            )}
            data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {category}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <Skeleton className="h-16 w-16 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <Card className="border-dashed border-2">
          <CardContent className="p-8 text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">No content yet</h3>
              <p className="text-muted-foreground text-sm">
                Add your first lesson to start learning
              </p>
            </div>
            <Link href="/add">
              <Button className="gradient-primary border-0" data-testid="button-add-first-content">
                Add Content
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredItems.map((item) => {
            const isContent = item.itemType === "content";
            const title = isContent ? (item as UserContent).title : (item as Topic).name;
            const TypeIcon = isContent 
              ? contentTypeIcons[(item as UserContent).type] || FileText 
              : BookOpen;
            const gradient = categoryGradients[item.category] || "gradient-primary";
            const status = isContent ? (item as UserContent).status : "ready";
            
            return (
              <Card 
                key={item.id} 
                className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer"
                data-testid={`card-library-${item.id}`}
              >
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className={cn("h-16 w-16 rounded-xl flex items-center justify-center", gradient)}>
                      <TypeIcon className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold truncate">{title}</h3>
                        {status === "processing" ? (
                          <Badge variant="secondary" className="shrink-0">
                            <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                            Processing
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="shrink-0">
                            {item.category}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                        {item.description || "Learn key concepts and test your knowledge"}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {item.estimatedMinutes} min
                        </span>
                        {status === "ready" && (
                          <Link href={`/?topic=${item.id}&type=${item.itemType}`}>
                            <Button size="sm" className="h-7 gradient-primary border-0" data-testid={`button-start-${item.id}`}>
                              <Play className="h-3 w-3 mr-1" />
                              Start
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
