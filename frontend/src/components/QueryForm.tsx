import { useState, FormEvent, KeyboardEvent } from 'react';
import { ArrowRight } from 'lucide-react';

interface QueryFormProps {
  onSubmit: (query: string) => void;
  isLoading: boolean;
}

export const QueryForm = ({ onSubmit, isLoading }: QueryFormProps) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSubmit(query.trim());
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  };

  return (
    <section className="mb-6">
      <div className="glass-card">
        <h2 className="text-2xl font-semibold mb-4">Ask Your Question</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-4">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="What would you like to know? (e.g., What is quantum computing?)"
              rows={3}
              required
              disabled={isLoading}
              className="w-full bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 resize-y transition-all disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="gradient-button flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span>{isLoading ? 'Processing...' : 'Ask AI'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
          Tip: Press <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded">Ctrl/Cmd + Enter</kbd> to submit
        </p>
      </div>
    </section>
  );
};

