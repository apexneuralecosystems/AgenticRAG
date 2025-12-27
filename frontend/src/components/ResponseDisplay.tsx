import { useState, useEffect } from 'react';
import { FileJson, FileText, Download } from 'lucide-react';
import { exportResponse } from '../utils/export';
import type { ExportFormat } from '../types';

interface ResponseDisplayProps {
  query: string;
  response: string;
  isLoading: boolean;
  onExport: (format: ExportFormat) => void;
}

export const ResponseDisplay = ({ query, response, isLoading, onExport }: ResponseDisplayProps) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    if (!response || isLoading) {
      setDisplayedText('');
      return;
    }

    // Typewriter effect
    const words = response.split(' ');
    let index = 0;
    setDisplayedText('');

    const timer = setInterval(() => {
      if (index < words.length) {
        setDisplayedText((prev) => prev + (prev ? ' ' : '') + words[index]);
        index++;
      } else {
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [response, isLoading]);

  if (!response && !isLoading) {
    return null;
  }

  return (
    <section className="mb-6">
      <div className="glass-card">
        <div className="flex justify-between items-center flex-wrap gap-4 mb-4">
          <h2 className="text-2xl font-semibold">AI Response</h2>
          {!isLoading && response && (
            <div className="flex gap-2">
              <button
                onClick={() => onExport('json')}
                className="action-button flex items-center gap-1 px-3 py-1.5 text-sm"
                title="Export as JSON"
              >
                <FileJson className="w-4 h-4" />
                <span>JSON</span>
              </button>
              <button
                onClick={() => onExport('markdown')}
                className="action-button flex items-center gap-1 px-3 py-1.5 text-sm"
                title="Export as Markdown"
              >
                <FileText className="w-4 h-4" />
                <span>MD</span>
              </button>
              <button
                onClick={() => onExport('text')}
                className="action-button flex items-center gap-1 px-3 py-1.5 text-sm"
                title="Export as Text"
              >
                <Download className="w-4 h-4" />
                <span>TXT</span>
              </button>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-12 h-12 border-4 border-gray-300 dark:border-gray-700 border-t-primary-500 rounded-full animate-spin" />
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              AI agents are researching and writing...
            </p>
          </div>
        ) : (
          <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 min-h-[200px]">
            <p className="text-gray-900 dark:text-gray-100 whitespace-pre-wrap leading-relaxed">
              {displayedText}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

