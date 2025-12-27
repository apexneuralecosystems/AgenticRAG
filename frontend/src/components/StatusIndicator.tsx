interface StatusIndicatorProps {
  status: string;
}

export const StatusIndicator = ({ status }: StatusIndicatorProps) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'connected':
        return {
          color: 'bg-green-500',
          text: 'Connected',
        };
      case 'api_offline':
        return {
          color: 'bg-red-500',
          text: 'API Server Offline',
        };
      case 'error':
        return {
          color: 'bg-red-500',
          text: 'Connection Error',
        };
      default:
        return {
          color: 'bg-gray-500',
          text: 'Checking connection...',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="flex items-center justify-center gap-2 text-sm">
      <span className={`w-2 h-2 rounded-full ${config.color} animate-pulse`} />
      <span className="text-gray-600 dark:text-gray-400">{config.text}</span>
    </div>
  );
};

