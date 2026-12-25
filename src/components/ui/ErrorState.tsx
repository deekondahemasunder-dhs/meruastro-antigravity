import React from "react";
import { AlertCircle, RotateCcw } from "lucide-react";

interface ErrorStateProps {
  title: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({
  title,
  message,
  onRetry,
  retryLabel = "Try again",
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center text-center rounded-[14px] border border-[#E8C8BD] bg-[#FFF6F3] px-5 py-6"
    >
      <AlertCircle className="h-5 w-5 text-primary-deep mb-2" aria-hidden="true" />
      <p className="text-[14px] font-semibold text-foreground">{title}</p>
      <p className="text-[13px] text-muted mt-1 max-w-sm leading-relaxed">
        {message}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 rounded-[10px] border border-border bg-white px-4 h-[40px] text-[13px] font-medium text-foreground hover:border-primary hover:text-primary-deep transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {retryLabel}
        </button>
      )}
    </div>
  );
}
