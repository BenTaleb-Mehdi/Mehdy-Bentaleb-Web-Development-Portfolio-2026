"use client";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Tilt } from "@/components/tilt";
const Scene = dynamic(() => import("./scene"), { ssr: false });

export function HeroVisual() {
  return (
    <Tilt className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-0"><Scene /></div>
      <div id="photo-slot" className="absolute z-10 inset-[24%] overflow-hidden rounded-full border border-border bg-secondary">
        <Image src="/mehdi.png" alt="Mehdi Bentaleb" fill priority sizes="360px" className="object-cover object-top" />
      </div>
      <span className="float z-10 absolute bottom-6 left-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium">👋 Salam, I’m available</span>
    </Tilt>
  );
}
