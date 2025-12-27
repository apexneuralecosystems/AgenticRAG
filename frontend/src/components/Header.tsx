import { ArrowLeft, Moon, Sun, Trash2 } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  onClearHistory: () => void;
}

export const Header = ({ theme, onToggleTheme, onClearHistory }: HeaderProps) => {
  const handleBackToHome = () => {
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <header className="mb-8 md:mb-12">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="text-5xl animate-float drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">🤖</div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-500 via-secondary-500 to-purple-600 bg-clip-text text-transparent drop-shadow-lg">
              Agentic RAG
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              AI Research Assistant
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleBackToHome}
            className="glass-button px-4 py-3 hover:scale-105 transition-transform flex items-center gap-2"
            title="Back to home"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium hidden sm:inline">Home</span>
          </button>
          <button
            onClick={onToggleTheme}
            className="glass-button p-3 hover:scale-105 transition-transform"
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
          <button
            onClick={onClearHistory}
            className="glass-button p-3 hover:scale-105 transition-transform"
            title="Clear history"
            aria-label="Clear history"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

