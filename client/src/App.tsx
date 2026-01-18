import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { BottomNavigation } from "@/components/bottom-navigation";
import NotFound from "@/pages/not-found";
import LearnPage from "@/pages/learn";
import ProgressPage from "@/pages/progress";
import LibraryPage from "@/pages/library";
import AddContentPage from "@/pages/add-content";
import { GraduationCap } from "lucide-react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LearnPage} />
      <Route path="/progress" component={ProgressPage} />
      <Route path="/library" component={LibraryPage} />
      <Route path="/add" component={AddContentPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-[100] border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg gradient-primary">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">DriveLearn</span>
          </div>
          <ThemeToggle />
        </div>
      </header>
      <main className="pb-20">
        {children}
      </main>
      <BottomNavigation />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="drivelearn-theme">
        <TooltipProvider>
          <AppLayout>
            <Router />
          </AppLayout>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
