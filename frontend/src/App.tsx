import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { QueryForm } from './components/QueryForm';
import { ResponseDisplay } from './components/ResponseDisplay';
import { HistorySection } from './components/HistorySection';
import { Toast } from './components/Toast';
import { StatusIndicator } from './components/StatusIndicator';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import { useAPIHealth } from './hooks/useAPIHealth';
import { queryAPI } from './utils/api';
import { exportResponse } from './utils/export';
import type { HistoryItem, ExportFormat } from './types';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { toast, showToast, hideToast } = useToast();
  const { apiStatus } = useAPIHealth();

  const [currentQuery, setCurrentQuery] = useState('');
  const [currentResponse, setCurrentResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const textarea = document.querySelector('textarea');
        textarea?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const loadHistory = async () => {
    try {
      const response = await queryAPI.getHistory();
      if (response.success && response.history.length > 0) {
        setHistory(response.history);
      }
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  };

  const handleQuerySubmit = async (query: string) => {
    setCurrentQuery(query);
    setIsLoading(true);
    setCurrentResponse('');

    try {
      const response = await queryAPI.submitQuery(query);

      if (response.success) {
        setCurrentResponse(response.response);
        await loadHistory(); // Refresh history
        showToast('Response received!', 'success');
      } else {
        throw new Error(response.error || 'Unknown error');
      }
    } catch (error: any) {
      console.error('Query error:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Request failed';
      showToast(errorMessage, 'error');
      setCurrentResponse(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = async () => {
    if (!window.confirm('Are you sure you want to clear all history?')) {
      return;
    }

    try {
      await queryAPI.clearHistory();
      setHistory([]);
      showToast('History cleared', 'success');
    } catch (error) {
      console.error('Failed to clear history:', error);
      showToast('Failed to clear history', 'error');
    }
  };

  const handleExport = useCallback(
    (format: ExportFormat) => {
      if (!currentResponse) {
        showToast('No response to export', 'error');
        return;
      }

      exportResponse(currentQuery, currentResponse, format);
      showToast(`Exported as ${format.toUpperCase()}`, 'success');
    },
    [currentQuery, currentResponse, showToast]
  );

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setCurrentQuery(item.query);
    setCurrentResponse(item.response);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-black transition-colors relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] animate-gradient-spin">
          <div className="absolute top-[30%] left-[30%] w-1/2 h-1/2 bg-primary-500/20 dark:bg-primary-500/15 rounded-full blur-3xl" />
          <div className="absolute top-[50%] left-[70%] w-1/2 h-1/2 bg-secondary-500/20 dark:bg-secondary-500/15 rounded-full blur-3xl" />
        </div>
      </div>

      {/* Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid-pattern opacity-20 dark:opacity-10" />

      {/* Floating Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-600/30 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-secondary-600/30 rounded-full blur-3xl animate-float-slower" />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-purple-600/25 rounded-full blur-3xl animate-float-medium" />
        <div className="absolute bottom-40 right-1/4 w-64 h-64 bg-indigo-600/25 rounded-full blur-3xl animate-float-fast" />
      </div>

      {/* Light rays effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 mix-blend-overlay opacity-30 dark:opacity-20">
        <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-primary-400/40 to-transparent animate-ray-1" />
        <div className="absolute top-0 left-2/4 w-1 h-full bg-gradient-to-b from-transparent via-secondary-400/40 to-transparent animate-ray-2" />
        <div className="absolute top-0 left-3/4 w-1 h-full bg-gradient-to-b from-transparent via-purple-400/40 to-transparent animate-ray-3" />
      </div>

      {/* Radial gradient overlays */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-primary-500/5 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-secondary-500/5 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative max-w-6xl mx-auto px-4 py-6 md:py-8 z-10">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          onClearHistory={handleClearHistory}
        />

        <main>
          <QueryForm onSubmit={handleQuerySubmit} isLoading={isLoading} />

          <ResponseDisplay
            query={currentQuery}
            response={currentResponse}
            isLoading={isLoading}
            onExport={handleExport}
          />

          <HistorySection history={history} onSelectItem={handleSelectHistoryItem} />
        </main>

        {/* Footer */}
        <footer className="mt-12 text-center space-y-3">
          <p className="text-gray-600 dark:text-gray-400">
            Powered by <strong>CrewAI</strong> & <strong>LitServe</strong>
          </p>
          <StatusIndicator status={apiStatus} />
        </footer>
      </div>

      {/* Toast Notification */}
      <Toast toast={toast} onClose={hideToast} />
    </div>
  );
}

export default App;

