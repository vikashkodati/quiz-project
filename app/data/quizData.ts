// Personality types
export type PersonalityType = 'boldAdventurer' | 'zenMinimalist' | 'nightOwl' | 'practicalPragmatist';

// Personality definitions with coffee pairings
export const personalities: Record<PersonalityType, {
  name: string;
  coffeeDrink: string;
  tagline: string;
  image: string;
  description: string;
}> = {
  boldAdventurer: {
    name: 'Bold Adventurer',
    coffeeDrink: 'Double Espresso',
    tagline: 'You live for intensity',
    image: '/images/bold-adventurer.jpg',
    description: 'You crave excitement and aren\'t afraid to dive into the unknown. Your coffee needs to match your energy—strong, intense, and unforgettable.'
  },
  zenMinimalist: {
    name: 'Zen Minimalist',
    coffeeDrink: 'Black Coffee, Single Origin',
    tagline: 'Simple. Clean. Perfect.',
    image: '/images/zen-minimalist.jpg',
    description: 'You appreciate the beauty in simplicity. Why complicate perfection? One great cup, brewed with intention, is all you need.'
  },
  nightOwl: {
    name: 'Night Owl',
    coffeeDrink: 'Red Eye (coffee + espresso shot)',
    tagline: 'Sleep is optional',
    image: '/images/night-owl.jpg',
    description: 'Your best ideas come after midnight. You need coffee that keeps up with your unconventional schedule and fuels those late-night inspirations.'
  },
  practicalPragmatist: {
    name: 'Practical Pragmatist',
    coffeeDrink: 'Large Drip, Whatever\'s Fresh',
    tagline: 'Just make it work',
    image: '/images/practical-pragmatist.jpg',
    description: 'You\'re efficient, no-nonsense, and results-driven. Coffee is fuel, and you need it reliable, fast, and in generous quantities.'
  }
};

// Quiz questions
export interface QuizAnswer {
  text: string;
  icon: string;
  personality: PersonalityType;
}

export interface QuizQuestion {
  question: string;
  answers: QuizAnswer[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: 'Pick your ideal weekend morning',
    answers: [
      { text: 'Sunrise hike with a thermos of strong coffee', icon: '🏔️', personality: 'boldAdventurer' },
      { text: 'Quiet meditation, then slowly brewing a perfect cup', icon: '🧘', personality: 'zenMinimalist' },
      { text: 'Rolling out of bed at noon after a late night', icon: '🌙', personality: 'nightOwl' },
      { text: 'Whatever gets caffeine in me fastest', icon: '⚡', personality: 'practicalPragmatist' }
    ]
  },
  {
    question: 'Your dream vacation looks like',
    answers: [
      { text: 'Backpacking through mountains, no itinerary', icon: '🧗', personality: 'boldAdventurer' },
      { text: 'Quiet cabin, good book, zero plans', icon: '🏡', personality: 'zenMinimalist' },
      { text: 'City that never sleeps, clubs and late dinners', icon: '🎉', personality: 'nightOwl' },
      { text: 'Well-researched trip, efficient, all the highlights', icon: '🗺️', personality: 'practicalPragmatist' }
    ]
  },
  {
    question: 'Pick a superpower',
    answers: [
      { text: 'Super strength', icon: '💪', personality: 'boldAdventurer' },
      { text: 'Mind reading (but peaceful, not chaotic)', icon: '🔮', personality: 'zenMinimalist' },
      { text: 'Night vision', icon: '👁️', personality: 'nightOwl' },
      { text: 'Time manipulation (get everything done faster)', icon: '⏰', personality: 'practicalPragmatist' }
    ]
  },
  {
    question: 'Pick a coffee shop vibe',
    answers: [
      { text: 'Loud music, industrial space, espresso bar', icon: '🎸', personality: 'boldAdventurer' },
      { text: 'Airy, minimal, natural light, one perfect menu item', icon: '🌿', personality: 'zenMinimalist' },
      { text: 'Dimly lit, open late, corner booth', icon: '🕯️', personality: 'nightOwl' },
      { text: 'Fast WiFi, outlets everywhere, gets the job done', icon: '💼', personality: 'practicalPragmatist' }
    ]
  }
];

// Calculate results from answers
export function calculateResults(answers: PersonalityType[]): { personality: PersonalityType; percentage: number }[] {
  const counts: Record<PersonalityType, number> = {
    boldAdventurer: 0,
    zenMinimalist: 0,
    nightOwl: 0,
    practicalPragmatist: 0
  };

  // Count each personality type
  answers.forEach(answer => {
    counts[answer]++;
  });

  // Calculate percentages and sort by highest first
  const total = answers.length;
  const results = Object.entries(counts)
    .map(([personality, count]) => ({
      personality: personality as PersonalityType,
      percentage: Math.round((count / total) * 100)
    }))
    .sort((a, b) => b.percentage - a.percentage);

  return results;
}
