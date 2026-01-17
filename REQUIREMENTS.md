# Coffee Personality Quiz - Requirements

## Overview
A fun personality quiz that recommends a coffee drink based on the user's personality type. Built for Basecamp Coffee's loyalty program.

---

## Personality → Coffee Pairings (4 Results)

| Personality | Coffee Drink | Tagline |
|-------------|--------------|---------|
| **Bold Adventurer** | Double Espresso | "You live for intensity" |
| **Zen Minimalist** | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| **Night Owl** | Red Eye (coffee + espresso shot) | "Sleep is optional" |
| **Practical Pragmatist** | Large Drip, Whatever's Fresh | "Just make it work" |

---

## Result Display Style

**Show all percentages** — Users see their full breakdown:
- "You're 50% Bold Adventurer, 30% Zen Minimalist, 20% Night Owl"
- Display all personality results with their coffee recommendations
- Primary result highlighted, others shown below

---

## Visual Style

**Style 4: Warm & Cozy**
- Earth tones (browns, creams, warm neutrals)
- Soft, inviting feel
- Rounded corners, gentle shadows
- Merriweather font for headings, Open Sans for body
- Coffee-cup progress indicator
- Cozy, approachable aesthetic that matches Basecamp brand

---

## Images

Coffee images for each result (stored in `/public/images/`):
- `bold-adventurer.jpg` — Rich espresso shot
- `zen-minimalist.jpg` — Clean, simple coffee cup
- `night-owl.jpg` — Dark, moody coffee aesthetic
- `practical-pragmatist.jpg` — Classic drip coffee

Source: Unsplash (free for commercial use)

---

## Icons

**Yes** — Use emoji icons next to each answer option to make the quiz more visual and engaging.

---

## Quiz Questions (4 Questions)

### Question 1: Pick your ideal weekend morning
| Answer | Icon | Maps To |
|--------|------|---------|
| Sunrise hike with a thermos of strong coffee | 🏔️ | Bold Adventurer |
| Quiet meditation, then slowly brewing a perfect cup | 🧘 | Zen Minimalist |
| Rolling out of bed at noon after a late night | 🌙 | Night Owl |
| Whatever gets caffeine in me fastest | ⚡ | Practical Pragmatist |

### Question 2: Your dream vacation looks like
| Answer | Icon | Maps To |
|--------|------|---------|
| Backpacking through mountains, no itinerary | 🧗 | Bold Adventurer |
| Quiet cabin, good book, zero plans | 🏡 | Zen Minimalist |
| City that never sleeps, clubs and late dinners | 🎉 | Night Owl |
| Well-researched trip, efficient, all the highlights | 🗺️ | Practical Pragmatist |

### Question 3: Pick a superpower
| Answer | Icon | Maps To |
|--------|------|---------|
| Super strength | 💪 | Bold Adventurer |
| Mind reading (but peaceful, not chaotic) | 🔮 | Zen Minimalist |
| Night vision | 👁️ | Night Owl |
| Time manipulation (get everything done faster) | ⏰ | Practical Pragmatist |

### Question 4: Pick a coffee shop vibe
| Answer | Icon | Maps To |
|--------|------|---------|
| Loud music, industrial space, espresso bar | 🎸 | Bold Adventurer |
| Airy, minimal, natural light, one perfect menu item | 🌿 | Zen Minimalist |
| Dimly lit, open late, corner booth | 🕯️ | Night Owl |
| Fast WiFi, outlets everywhere, gets the job done | 💼 | Practical Pragmatist |

---

## Quiz Logic

1. Each answer adds 1 point to its mapped personality
2. After all questions, calculate percentage for each personality
3. Display results sorted by percentage (highest first)
4. Show all personalities with their percentages and coffee recommendations
5. Primary result (highest %) gets featured treatment with image

---

## Technical Notes

- Framework: Next.js
- Styling: Tailwind CSS or styled-components (warm & cozy theme)
- No backend needed — all logic runs client-side
- Responsive design (mobile-first)
- Shareable results (nice for social)
