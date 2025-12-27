import { useState, useEffect } from 'react';
import { queryAPI } from '../utils/api';

export const useAPIHealth = () => {
  const [isHealthy, setIsHealthy] = useState<boolean>(false);
  const [apiStatus, setApiStatus] = useState<string>('checking');

  const checkHealth = async () => {
    try {
      const health = await queryAPI.checkHealth();
      if (health.web_app === 'healthy') {
        if (health.litserve_api === 'healthy') {
          setIsHealthy(true);
          setApiStatus('connected');
        } else {
          setIsHealthy(false);
          setApiStatus('api_offline');
        }
      }
    } catch (error) {
      setIsHealthy(false);
      setApiStatus('error');
      console.error('Health check failed:', error);
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return { isHealthy, apiStatus, checkHealth };
};

