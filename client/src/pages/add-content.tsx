import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Link as LinkIcon, FileType, Upload, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import type { InsertContent, UserContent } from "@shared/schema";

type ContentType = "pdf" | "link" | "text";

const contentTypes = [
  { 
    type: "pdf" as ContentType, 
    label: "Upload PDF", 
    icon: FileText, 
    gradient: "gradient-primary",
    description: "Upload a document to create lessons" 
  },
  { 
    type: "link" as ContentType, 
    label: "Add Link", 
    icon: LinkIcon, 
    gradient: "gradient-coral",
    description: "Paste a URL to learn from" 
  },
  { 
    type: "text" as ContentType, 
    label: "Paste Text", 
    icon: FileType, 
    gradient: "gradient-teal",
    description: "Add any text content directly" 
  },
];

const categories = [
  "Data Structures",
  "Algorithms",
  "DBMS",
  "Design Patterns",
  "System Design",
  "Programming",
  "Business",
  "Science",
  "General",
];

export default function AddContentPage() {
  const [selectedType, setSelectedType] = useState<ContentType | null>(null);
  const [title, setTitle] = useState("");
  const [source, setSource] = useState("");
  const [category, setCategory] = useState("General");
  const [description, setDescription] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createContentMutation = useMutation({
    mutationFn: async (data: InsertContent) => {
      const response = await apiRequest("POST", "/api/content", data);
      return response.json() as Promise<UserContent>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content"] });
      setIsSuccess(true);
      toast({
        title: "Content added!",
        description: "Your lesson is being prepared. Check back soon!",
      });
      setTimeout(() => {
        navigate("/library");
      }, 2000);
    },
    onError: () => {
      toast({
        title: "Failed to add content",
        description: "Please try again",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    if (!selectedType || !title) return;
    
    createContentMutation.mutate({
      title,
      type: selectedType,
      source: source || undefined,
      category,
      description: description || undefined,
      estimatedMinutes: 15,
      icon: selectedType === "pdf" ? "file-text" : selectedType === "link" ? "link" : "file-type",
    });
  };

  if (isSuccess) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center animate-fade-in">
          <CheckCircle2 className="h-10 w-10 text-white" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold">Content Added!</h2>
          <p className="text-muted-foreground">Your lesson is being prepared...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold gradient-text">Add Content</h1>
        <p className="text-muted-foreground">Create a lesson from any source</p>
      </div>

      {!selectedType ? (
        <div className="space-y-4">
          <p className="text-sm font-medium text-muted-foreground">Choose content type</p>
          <div className="grid gap-4">
            {contentTypes.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.type}
                  className="cursor-pointer hover-elevate active-elevate-2 overflow-hidden"
                  onClick={() => setSelectedType(item.type)}
                  data-testid={`card-type-${item.type}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className={cn("h-14 w-14 rounded-xl flex items-center justify-center", item.gradient)}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.label}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-fade-in">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedType(null)}
            className="text-muted-foreground"
          >
            ← Back to type selection
          </Button>

          <Card>
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b">
                <div className={cn(
                  "h-10 w-10 rounded-lg flex items-center justify-center",
                  contentTypes.find(t => t.type === selectedType)?.gradient
                )}>
                  {selectedType === "pdf" && <FileText className="h-5 w-5 text-white" />}
                  {selectedType === "link" && <LinkIcon className="h-5 w-5 text-white" />}
                  {selectedType === "text" && <FileType className="h-5 w-5 text-white" />}
                </div>
                <div>
                  <h3 className="font-semibold">
                    {contentTypes.find(t => t.type === selectedType)?.label}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {contentTypes.find(t => t.type === selectedType)?.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Introduction to Machine Learning"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    data-testid="input-content-title"
                  />
                </div>

                {selectedType === "pdf" && (
                  <div className="space-y-2">
                    <Label>Upload File</Label>
                    <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
                      <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PDF files up to 10MB
                      </p>
                    </div>
                  </div>
                )}

                {selectedType === "link" && (
                  <div className="space-y-2">
                    <Label htmlFor="url">URL *</Label>
                    <Input
                      id="url"
                      type="url"
                      placeholder="https://example.com/article"
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                      data-testid="input-content-url"
                    />
                  </div>
                )}

                {selectedType === "text" && (
                  <div className="space-y-2">
                    <Label htmlFor="text">Content *</Label>
                    <Textarea
                      id="text"
                      placeholder="Paste your text content here..."
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                      className="min-h-[150px] resize-none"
                      data-testid="input-content-text"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger data-testid="select-category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description (optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Brief description of what you'll learn"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="resize-none"
                    data-testid="input-content-description"
                  />
                </div>
              </div>

              <Button
                size="lg"
                className="w-full gradient-primary border-0"
                disabled={!title || createContentMutation.isPending}
                onClick={handleSubmit}
                data-testid="button-create-content"
              >
                {createContentMutation.isPending ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Create Lesson
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
