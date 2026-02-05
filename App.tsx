import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { StudyMode } from './components/StudyMode';
import { Quiz } from './components/Quiz';
import { QuizResult } from './components/QuizResult';
import { TableView } from './components/TableView';
import { useLocalStorage } from './hooks/useLocalStorage';
import { proseData, poetryData } from './data/literature';

type Category = 'all' | 'prose' | 'poetry';

interface Stats {
  totalQuizzes: number;
  totalCorrect: number;
  totalQuestions: number;
  bestScore: number;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

function Home() {
  const navigate = useNavigate();
  const [stats] = useLocalStorage<Stats>('hindi-sahitya-stats', {
    totalQuizzes: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    bestScore: 0,
  });

  // PWA States
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Listen for install prompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowInstallBanner(true);
    };

    // Listen for app installed
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setShowInstallBanner(false);
      setDeferredPrompt(null);
    };

    // Listen for online/offline
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
    setShowInstallBanner(false);
  };

  const overallAccuracy = stats.totalQuestions > 0 
    ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100) 
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 font-[Noto_Sans_Devanagari,sans-serif]">
      {/* Offline Indicator */}
      {!isOnline && (
        <div className="bg-amber-500 text-white text-center py-2 px-4 text-sm font-medium">
          📴 ऑफलाइन मोड - आप बिना इंटरनेट के भी ऐप का उपयोग कर सकते हैं
        </div>
      )}

      {/* Install Banner */}
      {showInstallBanner && !isInstalled && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📲</span>
            <div>
              <p className="font-semibold text-sm">ऐप इंस्टॉल करें!</p>
              <p className="text-xs text-green-100">होम स्क्रीन पर जोड़ें</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowInstallBanner(false)}
              className="px-3 py-1.5 text-sm text-green-100 hover:text-white"
            >
              बाद में
            </button>
            <button
              onClick={handleInstall}
              className="px-4 py-1.5 bg-white text-green-600 rounded-lg text-sm font-semibold hover:bg-green-50"
            >
              इंस्टॉल करें
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-gradient-to-r from-violet-600 to-purple-700 text-white py-8 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">📚 हिंदी साहित्य अभ्यास</h1>
          <p className="text-violet-200 text-lg">Hindi Literature Practice App</p>
          {isInstalled && (
            <span className="inline-block mt-2 px-3 py-1 bg-green-500/20 text-green-200 rounded-full text-xs">
              ✓ इंस्टॉल्ड
            </span>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-8 px-4">
        {/* Stats Cards */}
        {stats.totalQuizzes > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-md p-4 text-center">
              <div className="text-3xl font-bold text-violet-600">{stats.totalQuizzes}</div>
              <div className="text-sm text-gray-600">कुल क्विज़</div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-4 text-center">
              <div className="text-3xl font-bold text-green-600">{overallAccuracy}%</div>
              <div className="text-sm text-gray-600">सटीकता</div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-4 text-center">
              <div className="text-3xl font-bold text-amber-600">{stats.bestScore}%</div>
              <div className="text-sm text-gray-600">सर्वश्रेष्ठ</div>
            </div>
          </div>
        )}

        {/* Quick View Button */}
        <button
          onClick={() => navigate('/table')}
          className="w-full mb-8 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center gap-3 text-gray-700 font-semibold"
        >
          📋 सम्पूर्ण सूची देखें (View All)
        </button>

        {/* Study Mode Section */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">🎴</span> फ्लैशकार्ड अभ्यास (Study Mode)
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/study/prose')}
              className="bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              <div className="text-4xl mb-3">📖</div>
              <h3 className="text-xl font-bold mb-1">गद्य (Prose)</h3>
              <p className="text-amber-100 text-sm">{proseData.length} रचनाएँ</p>
            </button>

            <button
              onClick={() => navigate('/study/poetry')}
              className="bg-gradient-to-br from-violet-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              <div className="text-4xl mb-3">📜</div>
              <h3 className="text-xl font-bold mb-1">काव्य (Poetry)</h3>
              <p className="text-violet-100 text-sm">{poetryData.length} रचनाएँ</p>
            </button>

            <button
              onClick={() => navigate('/study/all')}
              className="bg-gradient-to-br from-pink-500 to-rose-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              <div className="text-4xl mb-3">📚</div>
              <h3 className="text-xl font-bold mb-1">सभी (All)</h3>
              <p className="text-pink-100 text-sm">{proseData.length + poetryData.length} रचनाएँ</p>
            </button>
          </div>
        </section>

        {/* Quiz Mode Section */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">🎯</span> क्विज़ मोड (Quiz Mode)
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/quiz/prose')}
              className="bg-white border-2 border-amber-400 text-amber-700 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all hover:border-amber-500 hover:bg-amber-50 active:scale-95"
            >
              <div className="text-4xl mb-3">📖</div>
              <h3 className="text-xl font-bold mb-1">गद्य क्विज़</h3>
              <p className="text-amber-500 text-sm">{proseData.length} प्रश्न</p>
            </button>

            <button
              onClick={() => navigate('/quiz/poetry')}
              className="bg-white border-2 border-violet-400 text-violet-700 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all hover:border-violet-500 hover:bg-violet-50 active:scale-95"
            >
              <div className="text-4xl mb-3">📜</div>
              <h3 className="text-xl font-bold mb-1">काव्य क्विज़</h3>
              <p className="text-violet-500 text-sm">{poetryData.length} प्रश्न</p>
            </button>

            <button
              onClick={() => navigate('/quiz/all')}
              className="bg-white border-2 border-pink-400 text-pink-700 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all hover:border-pink-500 hover:bg-pink-50 active:scale-95"
            >
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-xl font-bold mb-1">मिश्रित क्विज़</h3>
              <p className="text-pink-500 text-sm">{proseData.length + poetryData.length} प्रश्न</p>
            </button>
          </div>
        </section>

        {/* PWA Install Section (if not installed) */}
        {!isInstalled && deferredPrompt && (
          <section className="mb-8">
            <button
              onClick={handleInstall}
              className="w-full p-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-95"
            >
              <div className="flex items-center justify-center gap-4">
                <span className="text-4xl">📲</span>
                <div className="text-left">
                  <h3 className="text-xl font-bold">ऐप इंस्टॉल करें</h3>
                  <p className="text-green-100 text-sm">होम स्क्रीन पर जोड़ें और ऑफलाइन उपयोग करें</p>
                </div>
              </div>
            </button>
          </section>
        )}

        {/* Info Section */}
        <section className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">📝 कैसे उपयोग करें?</h2>
          <div className="space-y-3 text-gray-600">
            <p className="flex items-start gap-3">
              <span className="text-xl">🎴</span>
              <span><strong>फ्लैशकार्ड:</strong> कार्ड पर टैप करके उत्तर देखें और याद करें</span>
            </p>
            <p className="flex items-start gap-3">
              <span className="text-xl">🎯</span>
              <span><strong>क्विज़:</strong> MCQ प्रारूप में अपना ज्ञान परखें</span>
            </p>
            <p className="flex items-start gap-3">
              <span className="text-xl">📋</span>
              <span><strong>सूची:</strong> सभी लेखकों और रचनाओं को एक साथ देखें</span>
            </p>
            <p className="flex items-start gap-3">
              <span className="text-xl">📊</span>
              <span><strong>प्रगति:</strong> आपकी प्रगति स्वचालित रूप से सेव होती है</span>
            </p>
            <p className="flex items-start gap-3">
              <span className="text-xl">📴</span>
              <span><strong>ऑफलाइन:</strong> इंस्टॉल करने के बाद बिना इंटरनेट भी चलेगा</span>
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>हिंदी साहित्य अभ्यास ऐप | Hindi Sahitya Practice</p>
        <p className="text-xs mt-1">Version 1.0 | PWA Enabled ✓</p>
      </footer>
    </div>
  );
}

function StudyPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const category = location.pathname.split('/').pop() as Category || 'all';

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 py-8 px-4">
      <StudyMode category={category} onBack={() => navigate('/')} />
    </div>
  );
}

function QuizPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const category = location.pathname.split('/').pop() as Category || 'all';
  const [, setStats] = useLocalStorage<Stats>('hindi-sahitya-stats', {
    totalQuizzes: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    bestScore: 0,
  });

  const handleQuizComplete = (score: number, total: number) => {
    const percentage = Math.round((score / total) * 100);
    setStats(prev => ({
      totalQuizzes: prev.totalQuizzes + 1,
      totalCorrect: prev.totalCorrect + score,
      totalQuestions: prev.totalQuestions + total,
      bestScore: Math.max(prev.bestScore, percentage),
    }));
    navigate(`/result/${score}/${total}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 py-8 px-4">
      <Quiz category={category} onComplete={handleQuizComplete} onBack={() => navigate('/')} />
    </div>
  );
}

function ResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const parts = location.pathname.split('/');
  const score = parseInt(parts[2] || '0');
  const total = parseInt(parts[3] || '1');

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 py-8 px-4 flex items-center justify-center">
      <QuizResult
        score={score}
        total={total}
        onRestart={() => navigate(-1)}
        onBack={() => navigate('/')}
      />
    </div>
  );
}

export function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/study/:category" element={<StudyPage />} />
      <Route path="/quiz/:category" element={<QuizPage />} />
      <Route path="/result/:score/:total" element={<ResultPage />} />
      <Route path="/table" element={
        <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 py-8 px-4">
          <TableView onBack={() => navigate('/')} />
        </div>
      } />
    </Routes>
  );
}
