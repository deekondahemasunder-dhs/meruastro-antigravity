import React from "react";
import { Loader2 } from "lucide-react";

interface PrimaryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export function PrimaryButton({
  isLoading = false,
  loadingText,
  fullWidth = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...rest
}: PrimaryButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`btn-primary-gradient inline-flex items-center justify-center gap-2.5 rounded-[10px] px-6 h-[56px] text-[15px] font-semibold text-white tracking-[0.01em] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...rest}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
          <span>{loadingText || "Please wait..."}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
