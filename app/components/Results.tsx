'use client';

import Image from 'next/image';
import { PersonalityType, personalities } from '../data/quizData';

interface ResultsProps {
  results: { personality: PersonalityType; percentage: number }[];
  onRetake: () => void;
}

export default function Results({ results, onRetake }: ResultsProps) {
  const topResult = results[0];
  const topPersonality = personalities[topResult.personality];
  const otherResults = results.slice(1);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Featured Top Result */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
        <div className="relative w-full h-48 md:h-64">
          <Image
            src={topPersonality.image}
            alt={topPersonality.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="text-sm uppercase tracking-wide opacity-90">You are a</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">{topPersonality.name}</h2>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-4xl font-bold text-coffee">{topResult.percentage}%</span>
            <span className="text-coffee-light italic">{topPersonality.tagline}</span>
          </div>

          <p className="text-coffee-dark mb-4">{topPersonality.description}</p>

          <div className="bg-cream rounded-xl p-4">
            <p className="text-sm text-coffee-light mb-1">Your perfect drink</p>
            <p className="text-xl font-serif text-coffee-dark">{topPersonality.coffeeDrink}</p>
          </div>
        </div>
      </div>

      {/* Other Results */}
      <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
        <h3 className="text-lg font-serif text-coffee-dark mb-4">Your Full Breakdown</h3>
        <div className="space-y-4">
          {results.map((result, index) => {
            const personality = personalities[result.personality];
            return (
              <div key={result.personality} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className={`font-medium ${index === 0 ? 'text-coffee' : 'text-coffee-dark'}`}>
                      {personality.name}
                    </span>
                    <span className="text-coffee-light">{result.percentage}%</span>
                  </div>
                  <div className="h-2 bg-cream rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        index === 0 ? 'bg-coffee' : 'bg-coffee-light'
                      }`}
                      style={{ width: `${result.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Coffee Recommendations */}
      <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
        <h3 className="text-lg font-serif text-coffee-dark mb-4">All Your Coffee Matches</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.filter(r => r.percentage > 0).map((result) => {
            const personality = personalities[result.personality];
            return (
              <div key={result.personality} className="bg-cream rounded-xl p-4">
                <p className="text-sm text-coffee-light">{personality.name}</p>
                <p className="font-serif text-coffee-dark">{personality.coffeeDrink}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Retake Button */}
      <button
        onClick={onRetake}
        className="w-full py-4 bg-coffee text-white font-medium rounded-xl
                   hover:bg-coffee-dark transition-colors shadow-soft hover:shadow-md"
      >
        Retake Quiz
      </button>
    </div>
  );
}
