import { proseData, poetryData } from '../data/literature';
import { cn } from '../utils/cn';

interface TableViewProps {
  onBack: () => void;
}

export function TableView({ onBack }: TableViewProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-semibold transition-colors"
        >
          ← वापस
        </button>
        <h2 className="text-2xl font-bold text-gray-800">📚 सम्पूर्ण सूची</h2>
      </div>

      {/* Prose Table */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-amber-600 mb-4 flex items-center gap-2">
          📖 हिंदी गद्य (Prose)
        </h3>
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">
                <th className="px-6 py-4 text-left font-semibold">क्र.</th>
                <th className="px-6 py-4 text-left font-semibold">लेखक</th>
                <th className="px-6 py-4 text-left font-semibold">रचना</th>
              </tr>
            </thead>
            <tbody>
              {proseData.map((item, index) => (
                <tr 
                  key={item.id}
                  className={cn(
                    "border-b border-gray-100 hover:bg-amber-50 transition-colors",
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  )}
                >
                  <td className="px-6 py-4 text-gray-600">{index + 1}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">{item.author}</td>
                  <td className="px-6 py-4 text-gray-700">{item.work}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Poetry Table */}
      <div>
        <h3 className="text-xl font-bold text-violet-600 mb-4 flex items-center gap-2">
          📜 हिंदी काव्य (Poetry)
        </h3>
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-violet-500 to-purple-600 text-white">
                <th className="px-6 py-4 text-left font-semibold">क्र.</th>
                <th className="px-6 py-4 text-left font-semibold">कवि</th>
                <th className="px-6 py-4 text-left font-semibold">रचना</th>
              </tr>
            </thead>
            <tbody>
              {poetryData.map((item, index) => (
                <tr 
                  key={item.id}
                  className={cn(
                    "border-b border-gray-100 hover:bg-violet-50 transition-colors",
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  )}
                >
                  <td className="px-6 py-4 text-gray-600">{index + 1}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">{item.author}</td>
                  <td className="px-6 py-4 text-gray-700">{item.work}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
