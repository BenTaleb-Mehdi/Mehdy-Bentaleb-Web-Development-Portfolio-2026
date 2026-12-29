"use client";
import { useEffect, useRef, useState } from "react";

export function Reveal({ children, from = "up" }: { children: React.ReactNode; from?: "up" | "left" | "right" | "zoom" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); o.disconnect(); } }, { rootMargin: "0px 0px -80px 0px" });
    o.observe(ref.current!);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} className={`reveal from-${from} ${shown ? "shown" : ""}`}>{children}</div>;
}
