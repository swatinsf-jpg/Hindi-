import { useState, useMemo } from 'react';
import { allData, proseData, poetryData } from '../data/literature';
import { cn } from '../utils/cn';

interface QuizProps {
  category: 'all' | 'prose' | 'poetry';
  onComplete: (score: number, total: number) => void;
  onBack: () => void;
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function Quiz({ category, onComplete, onBack }: QuizProps) {
  const data = useMemo(() => {
    const sourceData = category === 'prose' ? proseData : category === 'poetry' ? poetryData : allData;
    return shuffleArray(sourceData);
  }, [category]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentItem = data[currentIndex];
  
  const options = useMemo(() => {
    const correctAnswer = currentItem.work;
    const otherWorks = allData
      .filter(item => item.id !== currentItem.id)
      .map(item => item.work);
    const wrongOptions = shuffleArray(otherWorks).slice(0, 3);
    return shuffleArray([correctAnswer, ...wrongOptions]);
  }, [currentItem]);

  const handleSelect = (answer: string) => {
    if (selectedAnswer) return;
    setSelectedAnswer(answer);
    setShowResult(true);
    
    if (answer === currentItem.work) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < data.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      const finalScore = selectedAnswer === currentItem.work ? score : score;
      onComplete(finalScore, data.length);
    }
  };

  const progress = ((currentIndex + 1) / data.length) * 100;

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>प्रश्न {currentIndex + 1} / {data.length}</span>
          <span>स्कोर: {score}</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-violet-500 to-purple-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className={cn(
        "rounded-2xl shadow-lg p-6 mb-6",
        currentItem.category === 'prose'
          ? "bg-gradient-to-br from-amber-500 to-orange-600"
          : "bg-gradient-to-br from-violet-500 to-purple-600"
      )}>
        <p className="text-white/70 text-sm mb-2">
          {currentItem.category === 'prose' ? '📖 गद्य' : '📜 काव्य'} - लेखक / कवि
        </p>
        <h2 className="text-2xl font-bold text-white">
          {currentItem.author}
        </h2>
        <p className="text-white/80 mt-3">इनकी रचना कौन सी है?</p>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {options.map((option, index) => {
          const isCorrect = option === currentItem.work;
          const isSelected = option === selectedAnswer;
          
          return (
            <button
              key={index}
              onClick={() => handleSelect(option)}
              disabled={showResult}
              className={cn(
                "w-full p-4 rounded-xl text-left font-medium transition-all duration-200 border-2",
                !showResult && "hover:bg-violet-50 hover:border-violet-300 bg-white border-gray-200",
                showResult && isCorrect && "bg-green-100 border-green-500 text-green-800",
                showResult && isSelected && !isCorrect && "bg-red-100 border-red-500 text-red-800",
                showResult && !isSelected && !isCorrect && "bg-gray-50 border-gray-200 text-gray-400"
              )}
            >
              <span className="mr-3 text-gray-400">{String.fromCharCode(65 + index)}.</span>
              {option}
              {showResult && isCorrect && <span className="float-right">✅</span>}
              {showResult && isSelected && !isCorrect && <span className="float-right">❌</span>}
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="mt-6 flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-semibold transition-colors"
        >
          ← वापस
        </button>
        {showResult && (
          <button
            onClick={handleNext}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white rounded-xl font-semibold transition-colors shadow-lg"
          >
            {currentIndex < data.length - 1 ? 'अगला प्रश्न →' : 'परिणाम देखें →'}
          </button>
        )}
      </div>
    </div>
  );
}
