import { useState, useCallback } from "react";
import Header from "@/components/Header";
import NewspaperCard, { type Newspaper } from "@/components/NewspaperCard";
import NewspaperModal from "@/components/NewspaperModal";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ThemeToggle from "@/components/ThemeToggle";

// todo: remove mock functionality - this will be replaced with real API data
const mockNewspapers: Newspaper[] = [
  {
    id: "the-hindu",
    name: "The Hindu",
    logo: "TH",
    color: "#1A365D",
    headlines: [
      { title: "Parliament passes landmark Digital Privacy Bill with bipartisan support", link: "https://thehindu.com", pubDate: "2024-12-17T10:00:00Z" },
      { title: "RBI maintains repo rate, signals accommodative stance for growth", link: "https://thehindu.com", pubDate: "2024-12-17T09:30:00Z" },
      { title: "India and UAE sign comprehensive economic partnership agreement", link: "https://thehindu.com", pubDate: "2024-12-17T08:45:00Z" },
      { title: "Supreme Court issues guidelines on environmental impact assessments", link: "https://thehindu.com", pubDate: "2024-12-17T08:00:00Z" },
      { title: "ISRO announces ambitious lunar mission for 2025", link: "https://thehindu.com", pubDate: "2024-12-17T07:30:00Z" },
      { title: "Monsoon session begins with opposition pushing for debate", link: "https://thehindu.com", pubDate: "2024-12-16T18:00:00Z" },
      { title: "Tech sector jobs show strong recovery in Q4 hiring data", link: "https://thehindu.com", pubDate: "2024-12-16T16:30:00Z" },
    ],
  },
  {
    id: "indian-express",
    name: "Indian Express",
    logo: "IE",
    color: "#C53030",
    headlines: [
      { title: "Election Commission announces schedule for five state assembly polls", link: "https://indianexpress.com", pubDate: "2024-12-17T10:15:00Z" },
      { title: "Stock markets rally as FII inflows surge to yearly high", link: "https://indianexpress.com", pubDate: "2024-12-17T09:45:00Z" },
      { title: "Cabinet approves new education policy implementation roadmap", link: "https://indianexpress.com", pubDate: "2024-12-17T09:00:00Z" },
      { title: "Delhi air quality improves after GRAP measures take effect", link: "https://indianexpress.com", pubDate: "2024-12-17T08:30:00Z" },
      { title: "Indian athletes clinch record medals at Asian Championships", link: "https://indianexpress.com", pubDate: "2024-12-17T08:00:00Z" },
      { title: "Railways unveils new Vande Bharat routes connecting tier-2 cities", link: "https://indianexpress.com", pubDate: "2024-12-16T17:30:00Z" },
    ],
  },
  {
    id: "times-of-india",
    name: "Times of India",
    logo: "TOI",
    color: "#2B6CB0",
    headlines: [
      { title: "India's GDP growth forecast revised upward by IMF to 7.2%", link: "https://timesofindia.com", pubDate: "2024-12-17T10:30:00Z" },
      { title: "Major IT companies announce campus hiring plans for 2025", link: "https://timesofindia.com", pubDate: "2024-12-17T10:00:00Z" },
      { title: "Mumbai metro line 3 to open for public in January 2025", link: "https://timesofindia.com", pubDate: "2024-12-17T09:15:00Z" },
      { title: "India hosts G20 climate summit focused on sustainable energy", link: "https://timesofindia.com", pubDate: "2024-12-17T08:45:00Z" },
      { title: "Bollywood box office sees record collections in December", link: "https://timesofindia.com", pubDate: "2024-12-17T08:00:00Z" },
      { title: "Startup ecosystem receives $15 billion in venture funding", link: "https://timesofindia.com", pubDate: "2024-12-16T18:00:00Z" },
      { title: "Electric vehicle sales cross one million units milestone", link: "https://timesofindia.com", pubDate: "2024-12-16T16:00:00Z" },
    ],
  },
  {
    id: "hindustan-times",
    name: "Hindustan Times",
    logo: "HT",
    color: "#38A169",
    headlines: [
      { title: "Centre announces comprehensive healthcare scheme expansion", link: "https://hindustantimes.com", pubDate: "2024-12-17T10:45:00Z" },
      { title: "India-China border talks yield positive outcomes", link: "https://hindustantimes.com", pubDate: "2024-12-17T10:00:00Z" },
      { title: "Renewable energy capacity crosses 200 GW landmark", link: "https://hindustantimes.com", pubDate: "2024-12-17T09:30:00Z" },
      { title: "UPI transactions hit all-time monthly high of 15 billion", link: "https://hindustantimes.com", pubDate: "2024-12-17T09:00:00Z" },
      { title: "Cricket: India squad announced for upcoming Test series", link: "https://hindustantimes.com", pubDate: "2024-12-17T08:15:00Z" },
      { title: "Smart city projects show measurable citizen satisfaction gains", link: "https://hindustantimes.com", pubDate: "2024-12-16T17:00:00Z" },
    ],
  },
];

export default function Home() {
  // todo: replace with real API fetching
  const [newspapers] = useState<Newspaper[]>(mockNewspapers);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(new Date());
  const [selectedNewspaper, setSelectedNewspaper] = useState<Newspaper | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRefresh = useCallback(() => {
    setIsLoading(true);
    // todo: replace with actual API call
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleCardClick = (newspaper: Newspaper) => {
    setSelectedNewspaper(newspaper);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedNewspaper(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header 
        lastUpdated={lastUpdated} 
        isRefreshing={isLoading} 
        onRefresh={handleRefresh} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            data-testid="grid-newspapers"
          >
            {newspapers.map((newspaper) => (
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
