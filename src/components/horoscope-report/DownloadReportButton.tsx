"use client";

import React from "react";
import { Printer } from "lucide-react";

interface DownloadReportButtonProps {
  label?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function DownloadReportButton({
  label = "Download PDF",
  variant = "primary",
  className = "",
}: DownloadReportButtonProps) {
  const handlePrint = () => {
    window.print();
  };

  if (variant === "secondary") {
    return (
      <button
        type="button"
        onClick={handlePrint}
        className={`inline-flex items-center justify-center gap-2 rounded-[10px] border border-primary/40 bg-white px-4 h-[44px] text-[13.5px] font-semibold text-primary-deep hover:bg-selected hover:border-primary transition-colors cursor-pointer ${className}`}
      >
        <Printer className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handlePrint}
      className={`btn-primary-gradient inline-flex items-center justify-center gap-2 rounded-[10px] px-5 h-[44px] text-[13.5px] font-semibold text-white cursor-pointer ${className}`}
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
