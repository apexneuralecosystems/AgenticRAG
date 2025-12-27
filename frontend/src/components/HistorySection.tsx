import { formatTimestamp } from '../utils/export';
import type { HistoryItem } from '../types';

interface HistorySectionProps {
  history: HistoryItem[];
  onSelectItem: (item: HistoryItem) => void;
}

export const HistorySection = ({ history, onSelectItem }: HistorySectionProps) => {
  if (history.length === 0) {
    return null;
  }

  // Show newest first
  const reversedHistory = [...history].reverse();

  return (
    <section className="mb-6">
      <div className="glass-card">
        <h2 className="text-2xl font-semibold mb-4">Query History</h2>
        <div className="space-y-3">
          {reversedHistory.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 border-l-4 border-primary-500 cursor-pointer hover:translate-x-1 hover:shadow-lg transition-all"
            >
              <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                Q: {item.query}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-3">
                {item.response}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-500">
                {formatTimestamp(item.timestamp)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

