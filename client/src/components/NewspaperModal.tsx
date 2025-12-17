import { ExternalLink, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { Newspaper } from "./NewspaperCard";

interface NewspaperModalProps {
  newspaper: Newspaper | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function NewspaperModal({ newspaper, isOpen, onClose }: NewspaperModalProps) {
  if (!newspaper) return null;

  const handleReadArticle = (link: string, e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent 
        className="max-w-2xl max-h-[85vh] p-0 overflow-hidden"
        data-testid="modal-newspaper"
      >
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-center gap-4">
            <div 
              className="w-14 h-14 rounded-md flex items-center justify-center text-white font-serif font-bold text-xl"
              style={{ backgroundColor: newspaper.color }}
            >
              {newspaper.logo}
            </div>
            <div>
              <DialogTitle 
                className="font-serif text-2xl font-bold text-foreground"
                data-testid="text-modal-newspaper-name"
              >
                {newspaper.name}
              </DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {newspaper.headlines.length} headlines available
              </p>
            </div>
          </div>
        </DialogHeader>

        <Separator />

        <ScrollArea className="max-h-[60vh]">
          <div className="p-6 pt-4">
            <ul className="space-y-1">
              {newspaper.headlines.map((headline, index) => (
                <li 
                  key={index}
                  className="group rounded-md p-3 hover-elevate active-elevate-2 transition-colors"
                  data-testid={`row-headline-${index}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-base font-medium text-foreground leading-snug">
                        {headline.title}
                      </h3>
                      {headline.pubDate && (
                        <span className="text-xs text-muted-foreground mt-1 block">
                          {new Date(headline.pubDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => handleReadArticle(headline.link, e)}
                      className="flex-shrink-0 text-primary"
                      data-testid={`button-read-article-${index}`}
                    >
                      Read
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </ScrollArea>

        <Separator />

        <div className="p-4 flex justify-end">
          <Button 
            variant="outline" 
            onClick={onClose}
            data-testid="button-close-modal"
          >
            <X className="w-4 h-4 mr-2" />
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
