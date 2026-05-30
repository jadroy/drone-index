"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Drone } from "@/data/drones";
import DroneCard, { type CardVariant } from "./DroneCard";

interface Props {
  title: string;
  subtitle?: string;
  drones: Drone[];
  variant?: CardVariant;
  selectedId?: string | null;
  onSelect?: (drone: Drone) => void;
}

export default function Carousel({ title, subtitle, drones, variant = "tall", selectedId, onSelect }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const nudge = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="py-5">
      <div className="mb-1 flex items-end justify-between px-6">
        <div>
          <h2 className="text-[17px] font-semibold tracking-tight text-neutral-900">{title}</h2>
          {subtitle && <p className="text-[13px] text-neutral-400">{subtitle}</p>}
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => nudge(-1)}
            aria-label="Scroll left"
            className="grid h-8 w-8 place-items-center rounded-full border border-neutral-200 text-neutral-400 transition hover:bg-neutral-50 hover:text-neutral-700"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => nudge(1)}
            aria-label="Scroll right"
            className="grid h-8 w-8 place-items-center rounded-full border border-neutral-200 text-neutral-400 transition hover:bg-neutral-50 hover:text-neutral-700"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="carousel-wrap">
        <div ref={ref} className="carousel">
          {drones.map((d) => (
            <DroneCard
              key={d.id}
              drone={d}
              variant={variant}
              selected={selectedId === d.id}
              onClick={onSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
