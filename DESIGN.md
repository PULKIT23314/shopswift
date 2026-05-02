# Design Brief: Amazon-Style E-commerce

## Purpose & Tone
Professional, trustworthy e-commerce platform. Neutral tone with warm energy on CTAs. Fast, clean, no distractions.

## Visual Direction
Minimalist modern commerce UI. Clean white cards, light gray background, warm amber-orange primary accent for purchase actions. Dark mode: deep navy backgrounds with warm amber maintained. Intentional use of spacing and typography hierarchy.

## Color Palette (OKLCH)

| Token | Light | Dark | Purpose |
|-------|-------|------|----------|
| Primary | `0.58 0.185 44` | `0.58 0.185 44` | CTAs: Add to Cart, primary buttons |
| Secondary | `0.75 0.15 254` | `0.45 0.12 254` | Links, interactive elements |
| Background | `0.98 0 0` | `0.12 0 0` | Page background |
| Card | `0.995 0 0` | `0.16 0 0` | Product cards, content surfaces |
| Muted | `0.92 0 0` | `0.25 0 0` | Secondary backgrounds, dividers |
| Destructive | `0.55 0.22 25` | `0.65 0.19 22` | Error states, remove actions |

## Typography
**Display/Body:** GeneralSans (geometric, clean, modern)  
**Mono:** GeistMono (code, prices, SKUs)  
**Scale:** 12/14/16/18/20/24/32px with 1.5 line height

## Structural Zones

| Zone | Treatment |
|------|----------|
| Header/Nav | Dark navy background (`--primary` with darker tint), white text, search bar with input styling |
| Product Grid | White cards on light gray background, hover shadow-hover, 2-4 columns responsive |
| Sidebar (Filters) | Muted background, clear category + price range sections |
| Cart Drawer | Overlay on card background, elevated shadow |
| Footer | Muted background with border-top |

## Component Patterns
- **Cards:** 2px border-radius, shadow-card default, shadow-hover on interactive
- **Buttons:** Primary (amber, no outline), Secondary (ghost style), Destructive (red)
- **Inputs:** Muted background, subtle border, focus ring with primary color
- **Rating Stars:** Amber/orange for filled, muted for empty

## Motion & Animation
- `transition-smooth`: Default 0.3s ease for interactive states
- Hover states on product cards: subtle shadow lift + scale 1.02
- Cart drawer: slide-in from right, 0.3s ease

## Anti-patterns Avoided
- No generic blue CTA (using warm amber instead)
- No rainbow palette (3 core colors: neutral, blue, amber)
- No flat white background everywhere (gray background for separation)
- No uniform rounded corners (6px for cards, 4px for inputs, full for badges)

## Signature Detail
Warm amber accent on all purchase actions creates subtle psychological cue for commerce without aggression. Clean white cards float on light gray, creating visual separation and making product images pop.
