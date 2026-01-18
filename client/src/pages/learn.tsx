import { useState, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { VoiceWaveform, VoicePulse } from "@/components/voice-waveform";
import { ModeBadge } from "@/components/mode-badge";
import { QuickActions } from "@/components/quick-actions";
import { cn } from "@/lib/utils";
import { Mic, MicOff, X, Plus, Sparkles, BookOpen } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Topic, LearningMode, VoiceState, LearningSession, UserContent } from "@shared/schema";

interface ConversationMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function LearnPage() {
  const [, navigate] = useLocation();
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const [currentMode, setCurrentMode] = useState<LearningMode>("explain");
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [conversation, setConversation] = useState<ConversationMessage[]>([]);
  const [isSessionActive, setIsSessionActive] = useState(false);
  
  const { data: topics = [] } = useQuery<Topic[]>({
    queryKey: ["/api/topics"],
  });
  
  const { data: userContent = [] } = useQuery<UserContent[]>({
    queryKey: ["/api/content"],
  });
  
  const readyContent = userContent.filter(c => c.status === "ready");
  const allLearningItems = [...topics, ...readyContent];
  
  const selectedTopic = topics.find(t => t.id === selectedTopicId);
  const selectedContent = userContent.find(c => c.id === selectedTopicId);
  const selectedItem = selectedTopic || selectedContent;
  const itemTitle = selectedTopic?.name || selectedContent?.title || "Learning";
  
  const startSessionMutation = useMutation({
    mutationFn: async (data: { topicId: string; mode: LearningMode }) => {
      const response = await apiRequest("POST", "/api/sessions", data);
      return response.json();
    },
    onSuccess: (session: LearningSession) => {
      setSessionId(session.id);
      setIsSessionActive(true);
      simulateAssistantResponse(`Let's learn about ${itemTitle}. I'll explain this topic step by step. Say "ready" when you want me to begin, or ask any specific question.`);
    },
  });
  
  const endSessionMutation = useMutation({
    mutationFn: async () => {
      if (!sessionId) return;
      const duration = Math.floor(Math.random() * 300) + 60;
      await apiRequest("PATCH", `/api/sessions/${sessionId}`, {
        durationSeconds: duration,
        endedAt: new Date().toISOString(),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sessions/history"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      setIsSessionActive(false);
      setSessionId(null);
      setConversation([]);
    },
  });
  
  const simulateAssistantResponse = useCallback((text: string) => {
    setVoiceState("thinking");
    
    setTimeout(() => {
      setVoiceState("speaking");
      setConversation(prev => [...prev, {
        role: "assistant",
        content: text,
        timestamp: new Date(),
      }]);
      
      const speakDuration = Math.min(text.length * 50, 5000);
      setTimeout(() => {
        setVoiceState("idle");
      }, speakDuration);
    }, 1000);
  }, []);
  
  const handlePushToTalk = useCallback(() => {
    if (voiceState === "listening") {
      setVoiceState("idle");
      
      const userMessages = [
        "Explain the concept again",
        "Can you give me an example?",
        "What are the edge cases?",
        "Quiz me on this",
        "I'm ready for the next topic",
      ];
      const randomMessage = userMessages[Math.floor(Math.random() * userMessages.length)];
      
      setConversation(prev => [...prev, {
        role: "user",
        content: randomMessage,
        timestamp: new Date(),
      }]);
      
      const content = selectedTopic?.content || selectedContent?.content;
      const responses: Record<string, string> = {
        "Explain the concept again": `Sure! Let me break it down differently. ${content?.explanation?.slice(0, 200) || "This concept involves understanding the fundamental principles and applying them systematically."}...`,
        "Can you give me an example?": "Here's a practical example: Imagine you have a sorted list of numbers from 1 to 100. To find number 73, instead of checking each number, you check the middle (50). Since 73 is greater, you only look at 51-100. Keep halving until you find it!",
        "What are the edge cases?": content?.commonMistakes?.[0] || "Common edge cases include empty inputs, single elements, and boundary conditions. Always validate your inputs first.",
        "Quiz me on this": content?.quizQuestions?.[0]?.question || "What is the time complexity of this approach, and why is it efficient?",
        "I'm ready for the next topic": "Great progress! You can select a new topic from the Library, or we can continue with more advanced concepts here.",
      };
      
      simulateAssistantResponse(responses[randomMessage] || "Let me explain that further...");
    } else if (voiceState === "idle") {
      setVoiceState("listening");
    }
  }, [voiceState, selectedTopic, simulateAssistantResponse]);
  
  const handleQuickAction = useCallback((action: string) => {
    const content = selectedTopic?.content || selectedContent?.content;
    const actionResponses: Record<string, string> = {
      repeat: `Let me repeat that. ${conversation[conversation.length - 1]?.content?.slice(0, 150) || "The key concept here is..."}`,
      hint: content?.quizQuestions?.[0]?.hints?.[0] || "Think about how you would approach this problem step by step. What's the first thing you need to consider?",
      quiz: content?.quizQuestions?.[0]?.question || "Here's a question: What makes this approach efficient compared to alternatives?",
      next: "Moving on to the next concept. Are you ready?",
    };
    
    if (action in actionResponses) {
      setConversation(prev => [...prev, {
        role: "user",
        content: `[${action.charAt(0).toUpperCase() + action.slice(1)}]`,
        timestamp: new Date(),
      }]);
      simulateAssistantResponse(actionResponses[action]);
    }
  }, [conversation, selectedTopic, selectedContent, simulateAssistantResponse]);
  
  const handleStartSession = useCallback((topicId: string) => {
    setSelectedTopicId(topicId);
    startSessionMutation.mutate({ topicId, mode: currentMode });
  }, [currentMode, startSessionMutation]);
  
  const handleEndSession = useCallback(() => {
    endSessionMutation.mutate();
  }, [endSessionMutation]);
  
  if (!isSessionActive) {
    return (
      <div className="flex flex-col h-full p-4 pb-20">
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-full gradient-primary flex items-center justify-center shadow-lg">
              <Mic className="w-12 h-12 text-white" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full gradient-coral flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl font-bold gradient-text">Ready to Learn?</h1>
            <p className="text-muted-foreground max-w-sm">
              Select any topic to begin your voice learning session. 
              Upload your own content or choose from our library.
            </p>
          </div>
          
          {allLearningItems.length > 0 ? (
            <div className="w-full max-w-sm space-y-3">
              <p className="text-sm text-muted-foreground">Quick Start:</p>
              <div className="grid grid-cols-2 gap-3">
                {allLearningItems.slice(0, 4).map((item) => {
                  const isContent = 'title' in item;
                  const title = isContent ? (item as UserContent).title : (item as Topic).name;
                  const gradient = isContent ? "gradient-teal" : "gradient-primary";
                  
                  return (
                    <Card
                      key={item.id}
                      className="h-auto p-3 cursor-pointer hover-elevate active-elevate-2 overflow-hidden"
                      onClick={() => handleStartSession(item.id)}
                      data-testid={`button-quick-start-${item.id}`}
                    >
                      <div className="flex flex-col items-start text-left gap-2">
                        <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", gradient)}>
                          <BookOpen className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <span className="font-medium text-sm line-clamp-1">{title}</span>
                          <span className="text-xs text-muted-foreground block">{item.estimatedMinutes} min</span>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          ) : (
            <Card className="w-full max-w-sm border-dashed border-2 p-6">
              <div className="text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <Plus className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">
                  No content yet. Add your first lesson!
                </p>
                <Link href="/add">
                  <Button className="gradient-primary border-0" data-testid="button-add-content">
                    Add Content
                  </Button>
                </Link>
              </div>
            </Card>
          )}
          
          <Link href="/library">
            <Button
              variant="ghost"
              className="text-primary"
              data-testid="button-view-library"
            >
              Browse Library
            </Button>
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={handleEndSession}
          data-testid="button-end-session"
        >
          <X className="h-5 w-5" />
        </Button>
        <div className="text-center">
          <h2 className="font-medium text-sm">{itemTitle}</h2>
          <ModeBadge mode={currentMode} size="sm" className="mt-1" />
        </div>
        <div className="w-9" />
      </div>
      
      <div className="flex-1 overflow-auto p-4 space-y-4 pb-48">
        {conversation.map((msg, i) => (
          <div
            key={i}
            className={cn(
              "max-w-[85%] animate-slide-up",
              msg.role === "user" ? "ml-auto" : "mr-auto"
            )}
          >
            <Card className={cn(
              "p-3 border-0",
              msg.role === "user" 
                ? "gradient-primary text-white" 
                : "bg-card"
            )}>
              <p className="text-sm leading-relaxed">{msg.content}</p>
            </Card>
            <p className={cn(
              "text-xs text-muted-foreground mt-1",
              msg.role === "user" ? "text-right" : "text-left"
            )}>
              {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        ))}
        
        {voiceState === "thinking" && (
          <div className="max-w-[85%] mr-auto animate-fade-in">
            <Card className="p-3 bg-card">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "0.2s" }} />
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "0.4s" }} />
                </div>
                <span className="text-sm text-muted-foreground">Thinking...</span>
              </div>
            </Card>
          </div>
        )}
      </div>
      
      <div className="fixed bottom-16 left-0 right-0 bg-gradient-to-t from-background via-background to-transparent pt-8 pb-4 px-4">
        <div className="max-w-lg mx-auto space-y-4">
          <div className="relative flex items-center justify-center h-24">
            <VoicePulse state={voiceState} />
            <div className="relative z-10">
              <VoiceWaveform state={voiceState} className="h-12" />
            </div>
          </div>
          
          <div className="text-center">
            <p className={cn(
              "text-sm font-medium transition-colors",
              voiceState === "listening" && "text-primary",
              voiceState === "speaking" && "text-chart-2",
              voiceState === "thinking" && "text-muted-foreground",
              voiceState === "idle" && "text-muted-foreground"
            )}>
              {voiceState === "idle" && "Tap to speak"}
              {voiceState === "listening" && "Listening..."}
              {voiceState === "thinking" && "Processing..."}
              {voiceState === "speaking" && "Speaking..."}
            </p>
          </div>
          
          <QuickActions 
            onAction={handleQuickAction}
            currentMode={currentMode}
            disabled={voiceState !== "idle"}
          />
          
          <div className="flex justify-center">
            <Button
              size="lg"
              className={cn(
                "w-20 h-20 rounded-full shadow-lg",
                voiceState === "listening" 
                  ? "bg-destructive hover:bg-destructive/90" 
                  : "gradient-primary"
              )}
              onClick={handlePushToTalk}
              disabled={voiceState === "thinking" || voiceState === "speaking"}
              data-testid="button-push-to-talk"
            >
              {voiceState === "listening" ? (
                <MicOff className="h-8 w-8 text-white" />
              ) : (
                <Mic className="h-8 w-8 text-white" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
