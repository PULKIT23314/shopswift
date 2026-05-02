interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[200px] gap-4 p-6"
      data-ocid="error_state"
    >
      <div className="text-destructive text-4xl">⚠️</div>
      <p className="text-destructive font-medium text-center">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-smooth"
          data-ocid="error.retry_button"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
