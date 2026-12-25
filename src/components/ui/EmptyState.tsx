import React from "react";
import { Compass } from "lucide-react";

interface EmptyStateProps {
  title: string;
  message: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <div className="card-luxury flex flex-col items-center justify-center text-center px-6 py-12">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-peach-soft border border-champagne-soft text-primary mb-4">
        <Compass className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      </span>
      <h2 className="font-editorial text-[24px] text-foreground">{title}</h2>
      <p className="text-[14px] text-muted mt-2 max-w-md leading-relaxed">
        {message}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
