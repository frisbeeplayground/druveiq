import { Mic, BarChart3, Library, PlusCircle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", label: "Learn", icon: Mic, gradient: "from-primary to-gradient-end" },
  { path: "/library", label: "Library", icon: Library, gradient: "from-coral to-amber" },
  { path: "/add", label: "Add", icon: PlusCircle, gradient: "from-teal to-primary" },
  { path: "/progress", label: "Progress", icon: BarChart3, gradient: "from-pink to-coral" },
];

export function BottomNavigation() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[100] border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80" data-testid="nav-bottom">
      <div className="mx-auto max-w-lg">
        <div className="flex items-center justify-around gap-1">
          {navItems.map((item) => {
            const isActive = location === item.path;
            const Icon = item.icon;
            
            return (
              <Link key={item.path} href={item.path}>
                <button
                  className={cn(
                    "flex flex-col items-center gap-1 px-4 py-3 min-h-[56px] transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <div className={cn(
                    "p-2 rounded-xl transition-all",
                    isActive && "bg-gradient-to-r " + item.gradient
                  )}>
                    <Icon className={cn(
                      "h-5 w-5 transition-colors",
                      isActive ? "text-white" : "text-muted-foreground"
                    )} />
                  </div>
                  <span className={cn(
                    "text-xs font-medium",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}>
                    {item.label}
                  </span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
