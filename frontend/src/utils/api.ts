import axios from 'axios';
import type { QueryRequest, QueryResponse, HistoryResponse, HealthResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 120000, // 2 minutes
});

export const queryAPI = {
  submitQuery: async (query: string): Promise<QueryResponse> => {
    const response = await api.post<QueryResponse>('/api/query', { query } as QueryRequest);
    return response.data;
  },

  getHistory: async (): Promise<HistoryResponse> => {
    const response = await api.get<HistoryResponse>('/api/history');
    return response.data;
  },

  clearHistory: async (): Promise<{ success: boolean; message: string }> => {
    const response = await api.delete('/api/history');
    return response.data;
  },

  checkHealth: async (): Promise<HealthResponse> => {
    const response = await api.get<HealthResponse>('/api/health');
    return response.data;
  },
};

export default api;

