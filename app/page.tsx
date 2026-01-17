'use client';

import { useState } from 'react';
import QuizQuestion from './components/QuizQuestion';
import ProgressBar from './components/ProgressBar';
import Results from './components/Results';
import { quizQuestions, calculateResults, PersonalityType } from './data/quizData';

type QuizState = 'welcome' | 'quiz' | 'results';

export default function Home() {
  const [quizState, setQuizState] = useState<QuizState>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);

  const handleStartQuiz = () => {
    setQuizState('quiz');
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleAnswer = (personality: PersonalityType) => {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizState('results');
    }
  };

  const handleRetake = () => {
    setQuizState('welcome');
    setCurrentQuestion(0);
    setAnswers([]);
  };

  return (
    <div className="min-h-screen bg-cream-light py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <p className="text-coffee-light text-sm uppercase tracking-wide mb-2">
            Basecamp Coffee
          </p>
        </header>

        {/* Welcome Screen */}
        {quizState === 'welcome' && (
          <div className="text-center py-12">
            <div className="mb-8">
              <span className="text-6xl">☕</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-coffee-dark mb-4">
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="text-lg text-coffee-light mb-8 max-w-md mx-auto">
              Answer 4 quick questions and discover your perfect Basecamp brew.
            </p>
            <button
              onClick={handleStartQuiz}
              className="px-8 py-4 bg-coffee text-white font-medium rounded-xl
                         hover:bg-coffee-dark transition-colors shadow-soft hover:shadow-md
                         text-lg"
            >
              Start the Quiz
            </button>
          </div>
        )}

        {/* Quiz Questions */}
        {quizState === 'quiz' && (
          <div className="py-8">
            <ProgressBar
              currentQuestion={currentQuestion}
              totalQuestions={quizQuestions.length}
            />
            <QuizQuestion
              question={quizQuestions[currentQuestion]}
              onAnswer={handleAnswer}
            />
            <p className="text-center text-coffee-light mt-6 text-sm">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </p>
          </div>
        )}

        {/* Results */}
        {quizState === 'results' && (
          <div className="py-8">
            <h1 className="text-3xl md:text-4xl font-serif text-coffee-dark text-center mb-8">
              Your Results Are In!
            </h1>
            <Results
              results={calculateResults(answers)}
              onRetake={handleRetake}
            />
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-cream">
          <p className="text-coffee-light text-sm">
            Made with love by Basecamp Coffee
          </p>
        </footer>
      </div>
    </div>
  );
}
