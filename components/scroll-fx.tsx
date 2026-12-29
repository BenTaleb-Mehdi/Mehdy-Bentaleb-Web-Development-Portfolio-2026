"use client";
import { useEffect, useRef } from "react";

function useScroll(update: (el: HTMLDivElement) => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = () => update(ref.current!);
    run();
    addEventListener("scroll", run, { passive: true });
    return () => removeEventListener("scroll", run);
  });
  return ref;
}

// The name opens from the centre as you leave the hero.
export function SpreadName() {
  const ref = useScroll((el) => {
    const t = Math.min(1, scrollY / 600);
    Array.from(el.children).forEach((c, i) => ((c as HTMLElement).style.transform = `translate(${(i - 2) * t * 6}px, ${t * (30 + Math.abs(i - 2) * 18)}px)`));
  });
  return (
    <div ref={ref} aria-hidden className="!mt-8 flex w-full justify-center overflow-hidden pb-24 text-[20vw] font-bold leading-none text-primary md:text-[200px]">
      {"MEHDI".split("").map((l, i) => <span key={i}>{l}</span>)}
    </div>
  );
}

// A line that draws itself beside the journey.
export function DrawLine({ children }: { children: React.ReactNode }) {
  const ref = useScroll((el) => {
    const r = el.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
    (el.firstElementChild as HTMLElement).style.transform = `scaleY(${t})`;
  });
  return (
    <div ref={ref} className="relative pl-5">
      <span className="absolute bottom-0 left-0 top-0 w-1 origin-top rounded bg-primary" />
      {children}
    </div>
  );
}
