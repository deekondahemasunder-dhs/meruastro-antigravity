import React from "react";
import type { PlanetaryPositionRow } from "@/types/horoscope-report";

function statusPillClasses(tone: PlanetaryPositionRow["statusTone"]) {
  if (tone === "positive") {
    return "bg-[var(--status-positive-bg)] text-[var(--status-positive-text)] border-[var(--status-positive-border)]";
  }
  if (tone === "info") {
    return "bg-[var(--status-info-bg)] text-[var(--status-info-text)] border-[var(--status-info-border)]";
  }
  return "bg-[var(--status-neutral-bg)] text-[var(--status-neutral-text)] border-[var(--status-neutral-border)]";
}

export function PlanetaryTable({ rows }: { rows: PlanetaryPositionRow[] }) {
  return (
    <div>
      {/* Desktop & tablet table */}
      <div className="hidden md:block overflow-x-auto rounded-[14px] border border-border bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-peach-soft/45 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
              <th className="py-3.5 px-4">Planet</th>
              <th className="py-3.5 px-4">Zodiac Sign</th>
              <th className="py-3.5 px-4">Longitude</th>
              <th className="py-3.5 px-4">Nakshatra</th>
              <th className="py-3.5 px-4 text-center">Pada</th>
              <th className="py-3.5 px-4 text-center">House</th>
              <th className="py-3.5 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70 text-[13.5px]">
            {rows.map((row, idx) => (
              <tr
                key={row.key}
                className={idx % 2 === 1 ? "bg-[#FCF9F5]" : "bg-white"}
              >
                <td className="py-3.5 px-4 font-semibold text-foreground whitespace-nowrap">
                  <span className="inline-flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-peach-soft border border-champagne-soft text-[14px] text-primary-deep">
                      {row.symbol}
                    </span>
                    <span>
                      <span className="block leading-tight">{row.planet}</span>
                      <span className="block text-[11px] font-normal text-muted">
                        {row.sanskritName}
                      </span>
                    </span>
                  </span>
                </td>
                <td className="py-3.5 px-4 text-foreground whitespace-nowrap">
                  {row.zodiacSign}
                </td>
                <td className="py-3.5 px-4 font-mono text-[12.5px] text-foreground whitespace-nowrap">
                  {row.longitude}
                </td>
                <td className="py-3.5 px-4 text-foreground whitespace-nowrap">
                  {row.nakshatra}
                </td>
                <td className="py-3.5 px-4 text-center text-foreground tabular-nums">
                  {row.pada}
                </td>
                <td className="py-3.5 px-4 text-center text-foreground tabular-nums">
                  {row.house > 0 ? row.house : "—"}
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium ${statusPillClasses(
                      row.statusTone
                    )}`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card stack */}
      <div className="md:hidden space-y-2.5">
        {rows.map((row) => (
          <div
            key={row.key}
            className="rounded-[12px] border border-border bg-white p-3.5"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border/60">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-peach-soft border border-champagne-soft text-[15px] text-primary-deep">
                  {row.symbol}
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-foreground leading-tight">
                    {row.planet}
                  </p>
                  <p className="text-[11.5px] text-muted">{row.sanskritName}</p>
                </div>
              </div>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusPillClasses(
                  row.statusTone
                )}`}
              >
                {row.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2.5 text-[12.5px]">
              <div>
                <span className="text-muted block text-[11px]">Sign</span>
                <span className="font-medium text-foreground">{row.zodiacSign}</span>
              </div>
              <div>
                <span className="text-muted block text-[11px]">Longitude</span>
                <span className="font-mono text-[12px] text-foreground">
                  {row.longitude}
                </span>
              </div>
              <div>
                <span className="text-muted block text-[11px]">Nakshatra</span>
                <span className="font-medium text-foreground">
                  {row.nakshatra} (P{row.pada})
                </span>
              </div>
              <div>
                <span className="text-muted block text-[11px]">House</span>
                <span className="font-medium text-foreground">
                  {row.house > 0 ? `House ${row.house}` : "Unavailable"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
