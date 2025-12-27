import type { ExportFormat } from '../types';

export const exportResponse = (
  query: string,
  response: string,
  format: ExportFormat
): void => {
  let content: string;
  let filename: string;
  let mimeType: string;

  const timestamp = new Date().toISOString();
  const localTime = new Date().toLocaleString();

  switch (format) {
    case 'json':
      content = JSON.stringify(
        {
          query,
          response,
          timestamp,
        },
        null,
        2
      );
      filename = 'agentic-rag-response.json';
      mimeType = 'application/json';
      break;

    case 'markdown':
      content = `# Agentic RAG Response\n\n## Query\n${query}\n\n## Response\n${response}\n\n---\n*Generated: ${localTime}*`;
      filename = 'agentic-rag-response.md';
      mimeType = 'text/markdown';
      break;

    case 'text':
      content = `Query: ${query}\n\nResponse:\n${response}\n\nGenerated: ${localTime}`;
      filename = 'agentic-rag-response.txt';
      mimeType = 'text/plain';
      break;
  }

  downloadFile(content, filename, mimeType);
};

const downloadFile = (content: string, filename: string, mimeType: string): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

