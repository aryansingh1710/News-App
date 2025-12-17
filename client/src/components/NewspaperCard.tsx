import { ExternalLink, ChevronRight, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface Headline {
  title: string;
  link: string;
  pubDate?: string;
}

export interface Newspaper {
  id: string;
  name: string;
  logo: string;
  color: string;
  headlines: Headline[];
  error?: string;
}

interface NewspaperCardProps {
  newspaper: Newspaper;
  onClick: () => void;
}

export default function NewspaperCard({ newspaper, onClick }: NewspaperCardProps) {
  const previewHeadlines = newspaper.headlines.slice(0, 3);
  const hasError = newspaper.error || newspaper.headlines.length === 0;

  return (
    <Card 
      className="p-6 transition-all duration-300 hover:shadow-lg cursor-pointer group hover-elevate active-elevate-2"
      onClick={onClick}
      data-testid={`card-newspaper-${newspaper.id}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div 
          className="w-12 h-12 rounded-md flex items-center justify-center text-white font-serif font-bold text-lg"
          style={{ backgroundColor: newspaper.color }}
          data-testid={`logo-newspaper-${newspaper.id}`}
        >
          {newspaper.logo}
        </div>
        <h2 
          className="font-serif text-xl font-semibold text-foreground"
          data-testid={`text-newspaper-name-${newspaper.id}`}
        >
          {newspaper.name}
        </h2>
      </div>

      {hasError ? (
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <AlertTriangle className="w-8 h-8 text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">
            {newspaper.error || "No headlines available"}
          </p>
        </div>
      ) : (
        <>
          <ul className="space-y-3 mb-4">
            {previewHeadlines.map((headline, index) => (
              <li 
                key={index}
                className="flex items-start gap-2"
              >
                <ChevronRight className="w-4 h-4 mt-1 text-muted-foreground flex-shrink-0" />
                <span 
                  className="text-sm text-foreground line-clamp-2"
                  data-testid={`text-headline-preview-${newspaper.id}-${index}`}
                >
                  {headline.title}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span className="text-xs text-muted-foreground">
              {newspaper.headlines.length} headlines
            </span>
            <Button 
              variant="ghost" 
              size="sm"
              className="text-primary"
              data-testid={`button-view-all-${newspaper.id}`}
            >
              View All
              <ExternalLink className="w-3 h-3 ml-1" />
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}
