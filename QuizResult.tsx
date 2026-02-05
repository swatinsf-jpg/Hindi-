interface QuizResultProps {
  score: number;
  total: number;
  onRestart: () => void;
  onBack: () => void;
}

export function QuizResult({ score, total, onRestart, onBack }: QuizResultProps) {
  const percentage = Math.round((score / total) * 100);
  
  const getMessage = () => {
    if (percentage === 100) return { emoji: '🏆', text: 'उत्कृष्ट! पूर्ण अंक!' };
    if (percentage >= 80) return { emoji: '🌟', text: 'बहुत बढ़िया!' };
    if (percentage >= 60) return { emoji: '👏', text: 'अच्छा प्रयास!' };
    if (percentage >= 40) return { emoji: '📖', text: 'और अभ्यास करें!' };
    return { emoji: '💪', text: 'हार मत मानो!' };
  };

  const { emoji, text } = getMessage();

  return (
    <div className="w-full max-w-md mx-auto text-center">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="text-7xl mb-4 animate-bounce">{emoji}</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">परिणाम</h2>
        <p className="text-xl text-gray-600 mb-6">{text}</p>
        
        <div className="relative w-40 h-40 mx-auto mb-6">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="#e5e7eb"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="url(#gradient)"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${percentage * 4.4} 440`}
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-violet-600">{percentage}%</span>
          </div>
        </div>

        <p className="text-lg text-gray-600 mb-8">
          आपने <span className="font-bold text-violet-600">{total}</span> में से{' '}
          <span className="font-bold text-green-600">{score}</span> सही उत्तर दिए
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-semibold transition-colors"
          >
            ← मुख्य पृष्ठ
          </button>
          <button
            onClick={onRestart}
            className="px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white rounded-xl font-semibold transition-colors shadow-lg"
          >
            🔄 फिर से खेलें
          </button>
        </div>
      </div>
    </div>
  );
}
