import { useState } from 'react';
import { LiteratureItem } from '../data/literature';
import { cn } from '../utils/cn';

interface FlashCardProps {
  item: LiteratureItem;
  mode: 'author-to-work' | 'work-to-author';
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function FlashCard({ item, mode, onCorrect, onIncorrect }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [answered, setAnswered] = useState<'correct' | 'incorrect' | null>(null);

  const front = mode === 'author-to-work' ? item.author : item.work;
  const back = mode === 'author-to-work' ? item.work : item.author;
  const frontLabel = mode === 'author-to-work' ? 'लेखक / कवि' : 'रचना';
  const backLabel = mode === 'author-to-work' ? 'रचना' : 'लेखक / कवि';

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true);
    }
  };

  const handleAnswer = (correct: boolean) => {
    if (answered) return;
    setAnswered(correct ? 'correct' : 'incorrect');
    if (correct) {
      onCorrect();
    } else {
      onIncorrect();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className={cn(
          "relative h-64 cursor-pointer perspective-1000",
          isFlipped && "pointer-events-none"
        )}
        onClick={handleFlip}
      >
        <div
          className={cn(
            "absolute inset-0 w-full h-full transition-transform duration-500 preserve-3d",
            isFlipped && "rotate-y-180"
          )}
        >
          {/* Front */}
          <div className={cn(
            "absolute inset-0 w-full h-full backface-hidden rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center",
            item.category === 'prose' 
              ? "bg-gradient-to-br from-amber-500 to-orange-600" 
              : "bg-gradient-to-br from-violet-500 to-purple-600"
          )}>
            <span className="text-white/70 text-sm mb-2">{frontLabel}</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center leading-relaxed">
              {front}
            </h2>
            <p className="mt-4 text-white/60 text-sm">👆 टैप करें उत्तर देखने के लिए</p>
          </div>

          {/* Back */}
          <div className={cn(
            "absolute inset-0 w-full h-full backface-hidden rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center rotate-y-180",
            item.category === 'prose'
              ? "bg-gradient-to-br from-orange-600 to-red-600"
              : "bg-gradient-to-br from-purple-600 to-pink-600"
          )}>
            <span className="text-white/70 text-sm mb-2">{backLabel}</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center leading-relaxed">
              {back}
            </h2>
          </div>
        </div>
      </div>

      {isFlipped && !answered && (
        <div className="mt-6 flex gap-4 justify-center">
          <button
            onClick={() => handleAnswer(false)}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors shadow-lg"
          >
            ❌ याद नहीं था
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-colors shadow-lg"
          >
            ✅ याद था
          </button>
        </div>
      )}

      {answered && (
        <div className={cn(
          "mt-6 text-center py-3 rounded-xl font-semibold",
          answered === 'correct' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        )}>
          {answered === 'correct' ? '🎉 बहुत बढ़िया!' : '📚 अगली बार याद रखें!'}
        </div>
      )}
    </div>
  );
}
