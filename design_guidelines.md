# News Aggregator Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Apple News and Flipboard's elegant card-based layouts, focusing on clean newspaper presentation, refined typography hierarchy, and seamless reading experience.

## Core Design Elements

### Typography
**Headlines**: Playfair Display or Merriweather (serif fonts for editorial elegance)
- Large newspaper titles: text-3xl to text-4xl, font-bold
- Article headlines: text-xl to text-2xl, font-semibold
- Preview text: text-base, font-normal

**Body Text**: Inter or Source Sans Pro (sans-serif for readability)
- Card descriptions: text-sm to text-base
- Metadata (date/source): text-xs to text-sm, opacity-75
- Button text: text-sm, font-medium

### Layout System
**Spacing Primitives**: Use Tailwind units of 3, 4, 6, 8, and 12
- Card padding: p-6 to p-8
- Grid gaps: gap-6 to gap-8
- Section spacing: py-12 to py-16
- Element margins: mb-3, mb-4, mb-6

**Grid Structure**:
- Desktop: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 (4 newspapers side-by-side)
- Tablet: 2 columns
- Mobile: Single column stack
- Container: max-w-7xl mx-auto

### Color Palette (User-Specified)
- **Primary**: #1A365D (deep navy) - Headers, primary elements
- **Secondary**: #2D3748 (charcoal) - Text, borders
- **Accent**: #3182CE (news blue) - Links, CTAs, hover states
- **Background**: #F7FAFC (light grey) - Page background
- **Cards**: #FFFFFF (white) - Card backgrounds
- **Text**: #2D3748 (dark grey) - Body text

### Component Library

**Newspaper Cards**:
- White background with subtle shadow (shadow-md hover:shadow-xl)
- Rounded corners (rounded-lg to rounded-xl)
- Newspaper logo at top (h-12 to h-16, object-contain)
- Newspaper name below logo (text-2xl, Playfair Display)
- Top 3-5 headlines preview with truncated text
- Smooth hover elevation animation
- "View All Headlines" button at bottom

**Modal/Expanded View**:
- Full-screen overlay with backdrop blur
- Centered content panel (max-w-4xl)
- Newspaper branding at top
- Scrollable headline list with separators
- Each headline as clickable row with external link icon
- "Read Full Article" links opening in new tab
- Close button (top-right X icon)

**Header**:
- App title with elegant typography (text-4xl, Playfair Display)
- Tagline/subtitle describing the aggregator
- Last updated timestamp
- Refresh button to fetch latest headlines

**Loading States**:
- Skeleton cards matching final card dimensions
- Subtle pulse animation
- Spinner for modal content loading

### Interactions & Animations
- Card hover: Subtle lift with shadow-xl transition
- Smooth scale transform on hover (scale-105)
- Fade-in animations for cards on load
- Modal entrance: Backdrop fade + content slide-up
- Gentle transitions (transition-all duration-300)
- Keep animations minimal and purposeful

### Responsive Behavior
**Mobile-First Approach**:
- Single column on mobile with full-width cards
- Touch-friendly tap targets (min 44px height)
- Readable font sizes on small screens
- Bottom-sheet style modal on mobile
- Collapsible header on scroll

### Images
**Newspaper Logos**: Required for each card (The Hindu, Indian Express, Times of India, Hindustan Times)
- Use official newspaper logos or wordmarks
- Monochrome or brand colors
- Consistent sizing and alignment
- Place at top of each card with mb-4 spacing

**No Hero Image**: This app focuses on content cards immediately, no hero section needed. Lead directly with newspaper grid.

### Accessibility
- Focus visible states for keyboard navigation
- ARIA labels for modal and interactive elements
- Semantic HTML (article, header, nav tags)
- External link indicators for screen readers
- Sufficient color contrast ratios

### Key UX Principles
- Immediate visual hierarchy: Newspaper → Headlines → Actions
- Generous whitespace prevents overwhelming dense news content
- Clear affordances: Cards look clickable, links are distinct
- Fast scanning: Preview headlines before diving deeper
- External links clearly indicated with icon and new tab behavior