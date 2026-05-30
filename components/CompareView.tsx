"use client";

import { X } from "lucide-react";
import type { Drone } from "@/data/drones";

function fmtWeight(g?: number) {
  if (!g) return "—";
  return g >= 1000 ? `${(g / 1000).toFixed(g % 1000 === 0 ? 0 : 1)} kg` : `${g} g`;
}

// Each row: label, accessor, and which direction "wins" for subtle highlighting.
const ROWS: { label: string; get: (d: Drone) => string; raw?: (d: Drone) => number | undefined; better?: "high" | "low" }[] = [
  { label: "Manufacturer", get: (d) => d.manufacturer },
  { label: "Country", get: (d) => d.country ?? "—" },
  { label: "Use case", get: (d) => d.useCase ?? "—" },
  { label: "Year", get: (d) => (d.year ? String(d.year) : "—"), raw: (d) => d.year, better: "high" },
  { label: "Price", get: (d) => d.cost ?? "—" },
  { label: "Flight time", get: (d) => (d.flightTime ? `${d.flightTime} min` : "—"), raw: (d) => d.flightTime, better: "high" },
  { label: "Top speed", get: (d) => (d.maxSpeed ? `${d.maxSpeed} km/h` : "—"), raw: (d) => d.maxSpeed, better: "high" },
  { label: "Range", get: (d) => (d.range ? `${d.range} km` : "—"), raw: (d) => d.range, better: "high" },
  { label: "Weight", get: (d) => fmtWeight(d.weight), raw: (d) => d.weight, better: "low" },
  { label: "Camera", get: (d) => d.camera ?? "—" },
];

function Column({ drone, onRemove }: { drone: Drone | null; onRemove?: () => void }) {
  if (!drone) {
    return (
      <div className="grid place-items-center rounded-2xl border border-dashed border-neutral-200 p-6 text-center text-[13px] text-neutral-400">
        Pick a drone from the carousels above
      </div>
    );
  }
  return (
    <div className="relative rounded-2xl border border-neutral-200 bg-white p-4">
      <button
        onClick={onRemove}
        aria-label="Remove"
        className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full text-neutral-300 transition hover:bg-neutral-50 hover:text-neutral-600"
      >
        <X size={15} />
      </button>
      <div className="flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-neutral-50 to-neutral-100">
        <span className="font-mono text-xs text-neutral-300">{drone.manufacturer}</span>
      </div>
      <h3 className="mt-3 text-[16px] font-semibold text-neutral-900">{drone.name}</h3>
      {drone.description && <p className="mt-1 text-[12.5px] leading-relaxed text-neutral-500">{drone.description}</p>}
    </div>
  );
}

interface Props {
  left: Drone | null;
  right: Drone | null;
  onClear: (side: "left" | "right") => void;
}

export default function CompareView({ left, right, onClear }: Props) {
  const winner = (row: (typeof ROWS)[number]): "left" | "right" | null => {
    if (!left || !right || !row.raw || !row.better) return null;
    const a = row.raw(left);
    const b = row.raw(right);
    if (a == null || b == null || a === b) return null;
    const leftWins = row.better === "high" ? a > b : a < b;
    return leftWins ? "left" : "right";
  };

  return (
    <section className="mx-auto max-w-3xl px-6 pb-24 pt-4">
      <div className="grid grid-cols-2 gap-3">
        <Column drone={left} onRemove={() => onClear("left")} />
        <Column drone={right} onRemove={() => onClear("right")} />
      </div>

      {(left || right) && (
        <div className="mt-3 overflow-hidden rounded-2xl border border-neutral-200">
          {ROWS.map((row, i) => {
            const w = winner(row);
            return (
              <div
                key={row.label}
                className={`grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-2.5 text-[13px] ${
                  i % 2 ? "bg-neutral-50/50" : "bg-white"
                }`}
              >
                <span className={`text-right font-mono ${w === "left" ? "font-semibold text-neutral-900" : "text-neutral-500"}`}>
                  {left ? row.get(left) : "—"}
                </span>
                <span className="px-2 text-center text-[10px] uppercase tracking-wide text-neutral-300">{row.label}</span>
                <span className={`font-mono ${w === "right" ? "font-semibold text-neutral-900" : "text-neutral-500"}`}>
                  {right ? row.get(right) : "—"}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
