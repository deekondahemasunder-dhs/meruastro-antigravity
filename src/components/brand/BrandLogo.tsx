import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  size = "md",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const iconDimensions = size === "sm" ? 28 : size === "lg" ? 40 : 34;
  const wordmarkClass =
    size === "sm"
      ? "text-[19px]"
      : size === "lg"
        ? "text-[26px]"
        : "text-[22px]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconDimensions}
        height={iconDimensions}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Subtle circular container halo */}
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="#FFF8F3"
          stroke="#E4DDD5"
          strokeWidth="1"
        />
        {/* Celestial orbit ellipse */}
        <ellipse
          cx="24"
          cy="26"
          rx="16.5"
          ry="7.5"
          transform="rotate(-22 24 26)"
          stroke="#D39A6E"
          strokeWidth="1.35"
        />
        {/* Rising sun */}
        <circle cx="24" cy="16" r="4.2" fill="#E94B29" />
        {/* Mount Meru outer geometric peak */}
        <path
          d="M12.5 34.5L24 16L35.5 34.5H12.5Z"
          fill="#FAF7F2"
          stroke="#282420"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        {/* Inner sacred peak balance */}
        <path
          d="M18.5 34.5L24 25L29.5 34.5"
          stroke="#E94B29"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Horizon base */}
        <line
          x1="10"
          y1="34.5"
          x2="38"
          y2="34.5"
          stroke="#282420"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Minimal orbital star */}
        <circle cx="36.5" cy="14.5" r="1.6" fill="#E94B29" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`${wordmarkClass} tracking-[-0.03em] font-semibold lowercase`}
        >
          <span className="text-foreground">meru</span>
          <span className="text-primary">astro</span>
        </span>
        {showTagline && (
          <span className="text-[11px] tracking-[0.04em] text-muted mt-1 font-normal">
            Ancient Wisdom. Modern Intelligence.
          </span>
        )}
      </span>
    </span>
  );
}
