"use client";

import React from "react";
import type { ChartStyle } from "@/types/birth-details";
import type { KundaliChartData } from "@/types/horoscope-report";

interface KundaliChartProps {
  chart: KundaliChartData;
  styleType: ChartStyle;
  compact?: boolean;
  className?: string;
}

const SOUTH_CELLS: Array<{ sign: number; row: number; col: number }> = [
  { sign: 12, row: 0, col: 0 },
  { sign: 1, row: 0, col: 1 },
  { sign: 2, row: 0, col: 2 },
  { sign: 3, row: 0, col: 3 },
  { sign: 11, row: 1, col: 0 },
  { sign: 4, row: 1, col: 3 },
  { sign: 10, row: 2, col: 0 },
  { sign: 5, row: 2, col: 3 },
  { sign: 9, row: 3, col: 0 },
  { sign: 8, row: 3, col: 1 },
  { sign: 7, row: 3, col: 2 },
  { sign: 6, row: 3, col: 3 },
];

// North Indian houses 1..12 label centroids in a 360x360 canvas
const NORTH_HOUSE_CENTERS: Record<
  number,
  { x: number; y: number; signX: number; signY: number }
> = {
  1: { x: 180, y: 92, signX: 180, signY: 146 },
  2: { x: 92, y: 44, signX: 92, signY: 74 },
  3: { x: 40, y: 94, signX: 68, signY: 94 },
  4: { x: 92, y: 180, signX: 148, signY: 180 },
  5: { x: 40, y: 266, signX: 68, signY: 266 },
  6: { x: 92, y: 316, signX: 92, signY: 286 },
  7: { x: 180, y: 268, signX: 180, signY: 214 },
  8: { x: 268, y: 316, signX: 268, signY: 286 },
  9: { x: 320, y: 266, signX: 292, signY: 266 },
  10: { x: 268, y: 180, signX: 212, signY: 180 },
  11: { x: 320, y: 94, signX: 292, signY: 94 },
  12: { x: 268, y: 44, signX: 268, signY: 74 },
};

// East Indian fixed sign positions in a 360x360 canvas (3x3 with corner diagonals)
const EAST_SIGN_CENTERS: Record<number, { x: number; y: number }> = {
  1: { x: 180, y: 60 },
  2: { x: 84, y: 38 },
  3: { x: 38, y: 84 },
  4: { x: 60, y: 180 },
  5: { x: 38, y: 276 },
  6: { x: 84, y: 322 },
  7: { x: 180, y: 300 },
  8: { x: 276, y: 322 },
  9: { x: 322, y: 276 },
  10: { x: 300, y: 180 },
  11: { x: 322, y: 84 },
  12: { x: 276, y: 38 },
};

const SHORT_SIGN_NAMES = [
  "",
  "Ar",
  "Ta",
  "Ge",
  "Cn",
  "Le",
  "Vi",
  "Li",
  "Sc",
  "Sg",
  "Cp",
  "Aq",
  "Pi",
];

function formatPlanetsLines(
  planets: Array<{ label: string; isRetrograde?: boolean }>
): string[] {
  if (planets.length === 0) return [];
  const items = planets.map((p) => (p.isRetrograde ? `${p.label}(R)` : p.label));
  if (items.length <= 2) return [items.join(" ")];
  const lines: string[] = [];
  for (let i = 0; i < items.length; i += 2) {
    lines.push(items.slice(i, i + 2).join(" "));
  }
  return lines;
}

export function KundaliChart({
  chart,
  styleType,
  compact = false,
  className = "",
}: KundaliChartProps) {
  const strokeColor = "#D39A6E";
  const accentColor = "#E94B29";
  const textColor = "#282420";
  const mutedColor = "#78695E";
  const bgIvory = "#FCFBF9";
  const lagnaFill = "#FFF1E8";

  if (styleType === "south") {
    const cellSize = 86;
    const pad = 8;
    const total = cellSize * 4 + pad * 2;
    return (
      <svg
        viewBox={`0 0 ${total} ${total}`}
        className={`w-full h-auto block ${className}`}
        role="img"
        aria-label={`${chart.title} in South Indian layout`}
      >
        <rect
          x="1"
          y="1"
          width={total - 2}
          height={total - 2}
          rx="12"
          fill={bgIvory}
          stroke={strokeColor}
          strokeWidth="1.5"
        />

        {/* Cells */}
        {SOUTH_CELLS.map(({ sign, row, col }) => {
          const x = pad + col * cellSize;
          const y = pad + row * cellSize;
          const placement = chart.placementsBySign[sign];
          const isLagna = placement?.isLagna;
          const lines = formatPlanetsLines(placement?.planets ?? []);

          return (
            <g key={sign}>
              <rect
                x={x}
                y={y}
                width={cellSize}
                height={cellSize}
                fill={isLagna ? lagnaFill : "transparent"}
                stroke={strokeColor}
                strokeWidth="1"
              />
              {/* Diagonal corner accent for Lagna */}
              {isLagna && (
                <>
                  <line
                    x1={x}
                    y1={y + 18}
                    x2={x + 18}
                    y2={y}
                    stroke={accentColor}
                    strokeWidth="1.4"
                  />
                  <line
                    x1={x}
                    y1={y + 24}
                    x2={x + 24}
                    y2={y}
                    stroke={accentColor}
                    strokeWidth="0.9"
                    strokeOpacity="0.6"
                  />
                </>
              )}
              {!compact && (
                <text
                  x={x + cellSize - 6}
                  y={y + 15}
                  textAnchor="end"
                  fontSize="9.5"
                  fill={isLagna ? accentColor : mutedColor}
                  fontWeight={isLagna ? 700 : 500}
                >
                  {SHORT_SIGN_NAMES[sign]}
                </text>
              )}
              {isLagna && (
                <text
                  x={x + 8}
                  y={y + cellSize - 8}
                  fontSize="9.5"
                  fontWeight={700}
                  fill={accentColor}
                >
                  Asc
                </text>
              )}
              {lines.map((line, idx) => (
                <text
                  key={idx}
                  x={x + cellSize / 2}
                  y={y + cellSize / 2 - (lines.length - 1) * 7 + idx * 15}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={compact ? "11" : "12.5"}
                  fontWeight={600}
                  fill={textColor}
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}

        {/* Center label */}
        <text
          x={total / 2}
          y={total / 2 - 12}
          textAnchor="middle"
          fontSize={compact ? "12" : "15"}
          fontWeight={600}
          fill={textColor}
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          {chart.id === "d1" ? "Rashi (D1)" : "Navamsa (D9)"}
        </text>
        <text
          x={total / 2}
          y={total / 2 + 10}
          textAnchor="middle"
          fontSize="10.5"
          fill={mutedColor}
          letterSpacing="0.08em"
        >
          SOUTH INDIAN
        </text>
        <text
          x={total / 2}
          y={total / 2 + 27}
          textAnchor="middle"
          fontSize="9.5"
          fill={accentColor}
          fontWeight={600}
        >
          {chart.note?.toLowerCase().includes("sample") ? "SAMPLE CHART" : "LAHIRI"}
        </text>
      </svg>
    );
  }

  if (styleType === "north") {
    return (
      <svg
        viewBox="0 0 360 360"
        className={`w-full h-auto block ${className}`}
        role="img"
        aria-label={`${chart.title} in North Indian layout`}
      >
        <defs>
          <clipPath id={`north-clip-${chart.id}`}>
            <rect x="8" y="8" width="344" height="344" rx="10" />
          </clipPath>
        </defs>
        <g clipPath={`url(#north-clip-${chart.id})`}>
          <rect x="8" y="8" width="344" height="344" fill={bgIvory} />
          {/* Subtle Lagna diamond highlight (House 1) */}
          <polygon
            points="180,8 266,94 180,180 94,94"
            fill={lagnaFill}
            fillOpacity="0.85"
          />
          {/* Diagonals */}
          <line x1="8" y1="8" x2="352" y2="352" stroke={strokeColor} strokeWidth="1.2" />
          <line x1="352" y1="8" x2="8" y2="352" stroke={strokeColor} strokeWidth="1.2" />
          {/* Inner diamond */}
          <polygon
            points="180,8 352,180 180,352 8,180"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1.3"
          />
        </g>
        <rect
          x="8"
          y="8"
          width="344"
          height="344"
          rx="10"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.6"
        />

        {/* Houses 1..12 */}
        {Array.from({ length: 12 }, (_, i) => i + 1).map((houseNum) => {
          const sign = ((chart.lagnaSignNumber + houseNum - 2) % 12) + 1;
          const placement = chart.placementsBySign[sign];
          const center = NORTH_HOUSE_CENTERS[houseNum];
          const lines = formatPlanetsLines(placement?.planets ?? []);

          return (
            <g key={houseNum}>
              {/* Sign number */}
              <text
                x={center.signX}
                y={center.signY}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="10.5"
                fontWeight={houseNum === 1 ? 700 : 500}
                fill={houseNum === 1 ? accentColor : mutedColor}
              >
                {sign}
              </text>
              {/* Planets */}
              {lines.map((line, idx) => (
                <text
                  key={idx}
                  x={center.x}
                  y={center.y - (lines.length - 1) * 7 + idx * 14}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={compact ? "10.5" : "12"}
                  fontWeight={600}
                  fill={textColor}
                >
                  {line}
                </text>
              ))}
              {houseNum === 1 && !compact && (
                <text
                  x={180}
                  y={52}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight={700}
                  fill={accentColor}
                  letterSpacing="0.06em"
                >
                  LAGNA
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  // East Indian Chart (3x3 with corner diagonals)
  return (
    <svg
      viewBox="0 0 360 360"
      className={`w-full h-auto block ${className}`}
      role="img"
      aria-label={`${chart.title} in East Indian layout`}
    >
      <defs>
        <clipPath id={`east-clip-${chart.id}`}>
          <rect x="8" y="8" width="344" height="344" rx="10" />
        </clipPath>
      </defs>
      <g clipPath={`url(#east-clip-${chart.id})`}>
        <rect x="8" y="8" width="344" height="344" fill={bgIvory} />
        {/* Highlight Lagna compartment subtly for D1 (Capricorn=10 middle-right) or D9 (Taurus=2) */}
        {chart.lagnaSignNumber === 10 && (
          <rect x="237" y="123" width="115" height="114" fill={lagnaFill} />
        )}
        {chart.lagnaSignNumber === 2 && (
          <polygon points="8,8 123,8 123,123" fill={lagnaFill} />
        )}

        {/* 3x3 grid lines */}
        <line x1="123" y1="8" x2="123" y2="352" stroke={strokeColor} strokeWidth="1.2" />
        <line x1="237" y1="8" x2="237" y2="352" stroke={strokeColor} strokeWidth="1.2" />
        <line x1="8" y1="123" x2="352" y2="123" stroke={strokeColor} strokeWidth="1.2" />
        <line x1="8" y1="237" x2="352" y2="237" stroke={strokeColor} strokeWidth="1.2" />

        {/* 4 corner diagonals */}
        <line x1="8" y1="8" x2="123" y2="123" stroke={strokeColor} strokeWidth="1.2" />
        <line x1="352" y1="8" x2="237" y2="123" stroke={strokeColor} strokeWidth="1.2" />
        <line x1="8" y1="352" x2="123" y2="237" stroke={strokeColor} strokeWidth="1.2" />
        <line x1="352" y1="352" x2="237" y2="237" stroke={strokeColor} strokeWidth="1.2" />
      </g>
      <rect
        x="8"
        y="8"
        width="344"
        height="344"
        rx="10"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.6"
      />

      {/* Center title */}
      <text
        x="180"
        y="170"
        textAnchor="middle"
        fontSize={compact ? "12" : "14.5"}
        fontWeight={600}
        fill={textColor}
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
      >
        {chart.id === "d1" ? "Rashi (D1)" : "Navamsa (D9)"}
      </text>
      <text
        x="180"
        y="190"
        textAnchor="middle"
        fontSize="10"
        fill={mutedColor}
        letterSpacing="0.08em"
      >
        EAST INDIAN
      </text>
      <text
        x="180"
        y="207"
        textAnchor="middle"
        fontSize="9"
        fill={accentColor}
        fontWeight={600}
      >
        {chart.note?.toLowerCase().includes("sample") ? "SAMPLE" : "LAHIRI"}
      </text>

      {Array.from({ length: 12 }, (_, i) => i + 1).map((sign) => {
        const center = EAST_SIGN_CENTERS[sign];
        const placement = chart.placementsBySign[sign];
        const isLagna = placement?.isLagna;
        const lines = formatPlanetsLines(placement?.planets ?? []);
        return (
          <g key={sign}>
            {!compact && lines.length === 0 && (
              <text
                x={center.x}
                y={center.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="9.5"
                fill={isLagna ? accentColor : "#9A8B7F"}
              >
                {SHORT_SIGN_NAMES[sign]}
              </text>
            )}
            {lines.map((line, idx) => (
              <text
                key={idx}
                x={center.x}
                y={center.y - (lines.length - 1) * 6.5 + idx * 13}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={compact ? "10" : "11"}
                fontWeight={600}
                fill={textColor}
              >
                {line}
              </text>
            ))}
            {isLagna && (
              <text
                x={center.x}
                y={center.y + 18}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight={700}
                fill={accentColor}
              >
                Asc
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
