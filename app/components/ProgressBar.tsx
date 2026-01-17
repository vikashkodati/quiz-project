'use client';

interface ProgressBarProps {
  currentQuestion: number;
  totalQuestions: number;
}

export default function ProgressBar({ currentQuestion, totalQuestions }: ProgressBarProps) {
  return (
    <div className="flex justify-center gap-3 mb-8">
      {Array.from({ length: totalQuestions }).map((_, index) => (
        <div
          key={index}
          className={`text-2xl md:text-3xl transition-all duration-300 ${
            index < currentQuestion
              ? 'opacity-100 scale-100'
              : index === currentQuestion
              ? 'opacity-100 scale-110'
              : 'opacity-30 scale-90'
          }`}
        >
          {index < currentQuestion ? '☕' : '🫘'}
        </div>
      ))}
    </div>
  );
}
