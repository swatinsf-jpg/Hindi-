import { useState, useMemo } from 'react';
import { allData, proseData, poetryData } from '../data/literature';
import { FlashCard } from './FlashCard';

interface StudyModeProps {
  category: 'all' | 'prose' | 'poetry';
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

export function StudyMode({ category, onBack }: StudyModeProps) {
  const data = useMemo(() => {
    const sourceData = category === 'prose' ? proseData : category === 'poetry' ? poetryData : allData;
    return shuffleArray(sourceData);
  }, [category]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [incorrect, setIncorrect] = useState(0);
  const [mode] = useState<'author-to-work' | 'work-to-author'>('author-to-work');
  const [showComplete, setShowComplete] = useState(false);

  const handleNext = () => {
    if (currentIndex < data.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setCorrect(0);
    setIncorrect(0);
    setShowComplete(false);
  };

  if (showComplete) {
    const percentage = Math.round((correct / data.length) * 100);
    return (
      <div className="w-full max-w-md mx-auto text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-6xl mb-4">
            {percentage >= 80 ? '🏆' : percentage >= 60 ? '⭐' : '📚'}
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">अभ्यास पूर्ण!</h2>
          <p className="text-gray-600 mb-6">
            आपने {data.length} में से {correct} सही याद किए
          </p>
          <div className="text-4xl font-bold text-violet-600 mb-6">
            {percentage}%
          </div>
          <div className="flex gap-4 justify-center">
            <button
              onClick={onBack}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-semibold transition-colors"
            >
              ← मुख्य पृष्ठ
            </button>
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white rounded-xl font-semibold transition-colors shadow-lg"
            >
              🔄 फिर से करें
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>कार्ड {currentIndex + 1} / {data.length}</span>
          <span className="flex gap-3">
            <span className="text-green-600">✓ {correct}</span>
            <span className="text-red-600">✗ {incorrect}</span>
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-violet-500 to-purple-600 transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / data.length) * 100}%` }}
          />
        </div>
      </div>

      <FlashCard
        key={currentIndex}
        item={data[currentIndex]}
        mode={mode}
        onCorrect={() => {
          setCorrect(prev => prev + 1);
          setTimeout(handleNext, 1000);
        }}
        onIncorrect={() => {
          setIncorrect(prev => prev + 1);
          setTimeout(handleNext, 1000);
        }}
      />

      <div className="mt-6 flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-semibold transition-colors"
        >
          ← वापस
        </button>
      </div>
    </div>
  );
}
