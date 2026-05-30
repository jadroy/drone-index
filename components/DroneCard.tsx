"use client";

import type { Drone } from "@/data/drones";

function fmtWeight(g?: number) {
  if (!g) return "—";
  return g >= 1000 ? `${(g / 1000).toFixed(g % 1000 === 0 ? 0 : 1)} kg` : `${g} g`;
}

/** A single stat row used inside cards. */
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1">
      <span className="text-[11px] uppercase tracking-wide text-neutral-400">{label}</span>
      <span className="font-mono text-[13px] text-neutral-700">{value}</span>
    </div>
  );
}

/** Empty viewport with the drone name — placeholder until imagery is added. */
function Viewport({ drone, tall }: { drone: Drone; tall?: boolean }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-neutral-50 to-neutral-100 ${
        tall ? "h-44" : "h-32"
      }`}
    >
      {drone.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={drone.imageUrl}
          alt={drone.name}
          className="h-full w-full"
          style={{ objectFit: drone.imageFit ?? "cover", objectPosition: drone.imagePosition ?? "center" }}
        />
      ) : (
        <span className="select-none font-mono text-xs text-neutral-300">{drone.manufacturer}</span>
      )}
      {drone.status && (
        <span className="absolute left-2 top-2 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-neutral-500 backdrop-blur">
          {drone.status}
        </span>
      )}
    </div>
  );
}

export type CardVariant = "tall" | "wide" | "mini";

interface Props {
  drone: Drone;
  variant?: CardVariant;
  selected?: boolean;
  onClick?: (drone: Drone) => void;
}

export default function DroneCard({ drone, variant = "tall", onClick, selected }: Props) {
  const widthCls =
    variant === "wide" ? "w-[340px]" : variant === "mini" ? "w-[200px]" : "w-[260px]";

  return (
    <button
      onClick={() => onClick?.(drone)}
      className={`group ${widthCls} rounded-2xl border bg-white p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] ${
        selected ? "border-neutral-900 ring-1 ring-neutral-900" : "border-neutral-200/80"
      }`}
    >
      <Viewport drone={drone} tall={variant !== "mini"} />

      <div className="mt-3 px-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="truncate text-[15px] font-semibold text-neutral-900">{drone.name}</h3>
          {drone.cost && <span className="shrink-0 text-[12px] text-neutral-400">{drone.cost}</span>}
        </div>
        <p className="mt-0.5 text-[12px] text-neutral-400">
          {drone.manufacturer}
          {drone.year ? ` · ${drone.year}` : ""}
        </p>

        {variant !== "mini" && (
          <div className="mt-3 border-t border-neutral-100 pt-2">
            <Stat label="Flight" value={drone.flightTime ? `${drone.flightTime} min` : "—"} />
            <Stat label="Top speed" value={drone.maxSpeed ? `${drone.maxSpeed} km/h` : "—"} />
            <Stat label="Weight" value={fmtWeight(drone.weight)} />
            {variant === "wide" && <Stat label="Range" value={drone.range ? `${drone.range} km` : "—"} />}
          </div>
        )}
      </div>
    </button>
  );
}
