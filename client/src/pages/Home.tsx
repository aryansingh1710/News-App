import { useState, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import NewspaperCard, { type Newspaper } from "@/components/NewspaperCard";
import NewspaperModal from "@/components/NewspaperModal";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ThemeToggle from "@/components/ThemeToggle";
import { queryClient } from "@/lib/queryClient";
import { AlertCircle } from "lucide-react";

export default function Home() {
  const [selectedNewspaper, setSelectedNewspaper] = useState<Newspaper | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: newspapers, isLoading, isError, isFetching, dataUpdatedAt } = useQuery<Newspaper[]>({
    queryKey: ["/api/newspapers"],
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
  });

  const handleRefresh = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ["/api/newspapers"] });
  }, []);

  const handleCardClick = (newspaper: Newspaper) => {
    setSelectedNewspaper(newspaper);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedNewspaper(null);
  };

  const lastUpdated = dataUpdatedAt ? new Date(dataUpdatedAt) : null;

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header 
        lastUpdated={lastUpdated} 
        isRefreshing={isFetching} 
        onRefresh={handleRefresh} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {isLoading ? (
          <LoadingSkeleton />
        ) : isError ? (
          <div 
            className="flex flex-col items-center justify-center py-16 text-center"
            data-testid="error-state"
          >
            <AlertCircle className="w-12 h-12 text-destructive mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Unable to fetch headlines
            </h2>
            <p className="text-muted-foreground mb-4">
              There was a problem connecting to the news sources. Please try again.
            </p>
            <button
              onClick={handleRefresh}
              className="text-primary underline"
              data-testid="button-retry"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            data-testid="grid-newspapers"
          >
            {newspapers?.map((newspaper) => (
              <NewspaperCard
                key={newspaper.id}
                newspaper={newspaper}
                onClick={() => handleCardClick(newspaper)}
              />
            ))}
          </div>
        )}
      </main>

      <NewspaperModal
        newspaper={selectedNewspaper}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <footer className="py-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-muted-foreground">
            NewsHub aggregates headlines from India's leading newspapers.
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> </span>
            All content belongs to respective publications.
          </p>
        </div>
      </footer>
    </div>
  );
}
