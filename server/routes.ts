import type { Express } from "express";
import { createServer, type Server } from "http";
import Parser from "rss-parser";

interface Headline {
  title: string;
  link: string;
  pubDate?: string;
}

interface Newspaper {
  id: string;
  name: string;
  logo: string;
  color: string;
  headlines: Headline[];
  error?: string;
}

interface CacheEntry {
  data: Newspaper[];
  timestamp: number;
}

const parser = new Parser({
  timeout: 10000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (compatible; NewsHub/1.0)',
  },
});

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
let cache: CacheEntry | null = null;

const newspaperConfigs = [
  {
    id: "the-hindu",
    name: "The Hindu",
    logo: "TH",
    color: "#1A365D",
    feedUrl: "https://www.thehindu.com/news/national/feeder/default.rss",
  },
  {
    id: "indian-express",
    name: "Indian Express",
    logo: "IE",
    color: "#C53030",
    feedUrl: "https://indianexpress.com/section/india/feed/",
  },
  {
    id: "times-of-india",
    name: "Times of India",
    logo: "TOI",
    color: "#2B6CB0",
    feedUrl: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms",
  },
  {
    id: "hindustan-times",
    name: "Hindustan Times",
    logo: "HT",
    color: "#38A169",
    feedUrl: "https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml",
  },
];

async function fetchNewspaperFeed(config: typeof newspaperConfigs[0]): Promise<Newspaper> {
  try {
    const feed = await parser.parseURL(config.feedUrl);
    const headlines: Headline[] = (feed.items || []).slice(0, 10).map((item) => ({
      title: item.title || "Untitled",
      link: item.link || "#",
      pubDate: item.pubDate || item.isoDate,
    }));

    return {
      id: config.id,
      name: config.name,
      logo: config.logo,
      color: config.color,
      headlines,
    };
  } catch (error) {
    console.error(`Error fetching ${config.name} feed:`, error);
    return {
      id: config.id,
      name: config.name,
      logo: config.logo,
      color: config.color,
      headlines: [],
      error: `Failed to fetch headlines from ${config.name}`,
    };
  }
}

async function getAllNewspapers(forceRefresh = false): Promise<Newspaper[]> {
  const now = Date.now();
  
  if (!forceRefresh && cache && (now - cache.timestamp) < CACHE_TTL_MS) {
    console.log('Serving newspapers from cache');
    return cache.data;
  }

  console.log('Fetching fresh newspaper feeds...');
  const newspapers = await Promise.all(
    newspaperConfigs.map(fetchNewspaperFeed)
  );
  
  cache = { data: newspapers, timestamp: now };
  return newspapers;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/newspapers", async (req, res) => {
    try {
      const forceRefresh = req.query.refresh === 'true';
      const newspapers = await getAllNewspapers(forceRefresh);
      res.json(newspapers);
    } catch (error) {
      console.error("Error fetching newspapers:", error);
      res.status(500).json({ error: "Failed to fetch newspaper feeds" });
    }
  });

  app.get("/api/newspapers/:id", async (req, res) => {
    const config = newspaperConfigs.find((c) => c.id === req.params.id);
    if (!config) {
      return res.status(404).json({ error: "Newspaper not found" });
    }

    try {
      const newspaper = await fetchNewspaperFeed(config);
      res.json(newspaper);
    } catch (error) {
      console.error(`Error fetching ${config.name}:`, error);
      res.status(500).json({ error: `Failed to fetch ${config.name} feed` });
    }
  });

  return httpServer;
}
