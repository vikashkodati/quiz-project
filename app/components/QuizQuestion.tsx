'use client';

import { QuizQuestion as QuizQuestionType, PersonalityType } from '../data/quizData';

interface QuizQuestionProps {
  question: QuizQuestionType;
  onAnswer: (personality: PersonalityType) => void;
}

export default function QuizQuestion({ question, onAnswer }: QuizQuestionProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-serif text-coffee-dark text-center mb-8">
        {question.question}
      </h2>

      <div className="flex flex-col gap-4">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onAnswer(answer.personality)}
            className="w-full p-4 md:p-5 bg-white border-2 border-coffee-light rounded-xl
                       hover:border-coffee hover:bg-cream-light transition-all duration-200
                       text-left flex items-center gap-4 group shadow-soft hover:shadow-md"
          >
            <span className="text-2xl md:text-3xl group-hover:scale-110 transition-transform">
              {answer.icon}
            </span>
            <span className="text-coffee-dark text-base md:text-lg">
              {answer.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
