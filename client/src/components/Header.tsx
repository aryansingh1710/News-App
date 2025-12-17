import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  lastUpdated: Date | null;
  isRefreshing: boolean;
  onRefresh: () => void;
}

export default function Header({ lastUpdated, isRefreshing, onRefresh }: HeaderProps) {
  const formatTime = (date: Date | null) => {
    if (!date) return "Never";
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <header className="py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 
              className="font-serif text-4xl md:text-5xl font-bold text-foreground tracking-tight"
              data-testid="text-app-title"
            >
              NewsHub
            </h1>
            <p 
              className="mt-2 text-muted-foreground text-base md:text-lg"
              data-testid="text-app-tagline"
            >
              Today's top headlines from India's leading newspapers
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <span 
              className="text-sm text-muted-foreground"
              data-testid="text-last-updated"
            >
              Last updated: {formatTime(lastUpdated)}
            </span>
            <Button
              variant="outline"
              onClick={onRefresh}
              disabled={isRefreshing}
              data-testid="button-refresh"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
