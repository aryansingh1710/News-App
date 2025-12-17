# NewsHub - Indian News Aggregator

## Overview

NewsHub is a fully functional news aggregation application that displays live top headlines from India's leading newspapers (The Hindu, Indian Express, Times of India, and Hindustan Times). The application fetches real RSS feeds from multiple news sources and presents them in an elegant, card-based layout inspired by Apple News and Flipboard. Users can view headline previews on cards and click to see all headlines from a specific newspaper in a modal dialog with direct links to full articles.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens defined in CSS variables
- **Build Tool**: Vite with React plugin

**Design Pattern**: The frontend follows a component-based architecture with:
- Page components in `client/src/pages/`
- Reusable UI components in `client/src/components/`
- shadcn/ui primitives in `client/src/components/ui/`
- Custom hooks in `client/src/hooks/`

**Typography & Design**: Uses a dual-font system with serif fonts (Playfair Display/Merriweather) for headlines and sans-serif (Inter/Source Sans Pro) for body text. Follows a news-focused color palette with deep navy primary, charcoal text, and news blue accents.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Server**: HTTP server with Vite middleware for development
- **RSS Parsing**: Uses `rss-parser` library to fetch and parse newspaper RSS feeds
- **Caching**: In-memory cache with 5-minute TTL for RSS feed data

**API Structure**:
- `GET /api/newspapers` - Returns array of newspapers with their headlines

**Data Flow**: 
1. Client requests newspapers via React Query
2. Server checks cache for fresh data
3. If stale, fetches RSS feeds from all newspaper sources in parallel
4. Parses and normalizes feed data
5. Returns structured newspaper objects with headlines

### Data Storage
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Basic user schema in `shared/schema.ts` (users table with id, username, password)
- **Current Usage**: MemStorage class for in-memory user storage (database not actively used for news features)
- **Validation**: Zod schemas via drizzle-zod for type-safe data validation

### Theme Support
- Light and dark mode with CSS variables
- Theme toggle component with localStorage persistence
- System preference detection on initial load

## External Dependencies

### RSS Feed Sources
- The Hindu: `https://www.thehindu.com/news/national/feeder/default.rss`
- Indian Express: `https://indianexpress.com/section/india/feed/`
- Times of India (configured in routes)
- Hindustan Times (configured in routes)

### Database
- PostgreSQL (configured via `DATABASE_URL` environment variable)
- Drizzle Kit for migrations (`db:push` command)

### Key NPM Packages
- `rss-parser` - RSS/Atom feed parsing
- `@tanstack/react-query` - Data fetching and caching
- `drizzle-orm` / `drizzle-zod` - Database ORM and validation
- `express` / `express-session` - Server framework
- Full shadcn/ui component set (Radix UI primitives)
- `wouter` - Client-side routing
- `lucide-react` - Icon library

### Development Tools
- Vite with HMR for development
- Replit-specific plugins for development banner and cartographer
- TypeScript with strict mode
- esbuild for production server bundling