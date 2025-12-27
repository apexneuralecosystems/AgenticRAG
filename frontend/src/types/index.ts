export interface QueryRequest {
  query: string;
}

export interface QueryResponse {
  success: boolean;
  response: string;
  timestamp: string;
  error?: string;
}

export interface HistoryItem {
  id: number;
  query: string;
  response: string;
  timestamp: string;
}

export interface HistoryResponse {
  success: boolean;
  history: HistoryItem[];
}

export interface HealthResponse {
  web_app: string;
  litserve_api: string;
  timestamp: string;
}

export type ExportFormat = 'json' | 'markdown' | 'text';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  message: string;
  type: ToastType;
}

