"use client";

import { useMemo, useState } from "react";
import { drones, type Drone } from "@/data/drones";
import Carousel from "@/components/Carousel";
import CompareView from "@/components/CompareView";

export default function HomeClient() {
  const [left, setLeft] = useState<Drone | null>(null);
  const [right, setRight] = useState<Drone | null>(null);

  // Click a card → fill the first empty compare slot (or replace the right).
  const handleSelect = (d: Drone) => {
    if (left?.id === d.id) return setLeft(null);
    if (right?.id === d.id) return setRight(null);
    if (!left) return setLeft(d);
    setRight(d);
  };

  const clear = (side: "left" | "right") => (side === "left" ? setLeft(null) : setRight(null));
  const selectedIds = [left?.id, right?.id].filter(Boolean) as string[];

  const byUse = useMemo(() => {
    const groups: Record<string, Drone[]> = {};
    for (const d of drones) {
      const k = d.useCase ?? "Other";
      (groups[k] ??= []).push(d);
    }
    return groups;
  }, []);

  return (
    <main className="min-h-screen">
      <header className="px-6 pb-2 pt-14 sm:pt-20">
        <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-neutral-400">Drone Index</p>
        <h1 className="mt-2 max-w-xl text-[34px] font-semibold leading-[1.1] tracking-tight text-neutral-900 sm:text-[40px]">
          Every drone worth knowing, in one scroll.
        </h1>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-neutral-500">
          Tap any two to compare them side by side. {drones.length} drones and counting.
        </p>
      </header>

      {/* Featured — wide cards */}
      <Carousel
        title="Featured"
        subtitle="The headliners"
        drones={drones.slice(0, 5)}
        variant="wide"
        selectedId={selectedIds[0] ?? null}
        onSelect={handleSelect}
      />

      {/* One carousel per use case — tall cards */}
      {Object.entries(byUse).map(([use, items]) => (
        <Carousel
          key={use}
          title={use}
          drones={items}
          variant="tall"
          selectedId={selectedIds[0] ?? null}
          onSelect={handleSelect}
        />
      ))}

      {/* All — mini cards */}
      <Carousel title="All drones" drones={drones} variant="mini" onSelect={handleSelect} />

      <div className="mt-6 border-t border-neutral-100">
        <h2 className="px-6 pb-1 pt-8 text-[17px] font-semibold tracking-tight text-neutral-900">Compare</h2>
        <CompareView left={left} right={right} onClear={clear} />
      </div>
    </main>
  );
}
