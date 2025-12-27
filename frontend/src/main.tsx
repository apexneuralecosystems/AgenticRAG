import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import { LandingPage } from './components/LandingPage.tsx'
import { Terms } from './pages/Terms.tsx'
import { Privacy } from './pages/Privacy.tsx'
import App from './App.tsx'
import './index.css'

const Root = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    // Listen for navigation changes
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToApp = () => {
    window.history.pushState({}, '', '/AgenticAsk');
    setCurrentPath('/AgenticAsk');
  };

  // Route to App
  if (currentPath === '/AgenticAsk') {
    return <App />;
  }

  // Route to Terms
  if (currentPath === '/terms') {
    return <Terms />;
  }

  // Route to Privacy
  if (currentPath === '/privacy') {
    return <Privacy />;
  }

  // Default route to Landing Page
  return <LandingPage onGetStarted={navigateToApp} />;
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)

