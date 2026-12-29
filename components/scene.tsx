"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Mesh } from "three";

function Knot({ still }: { still: boolean }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, d) => {
    if (!ref.current || still) return;
    ref.current.rotation.x += d * 0.15;
    ref.current.rotation.y += d * 0.25;
  });
  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[1.5, 0.4, 140, 18]} />
      <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.45} />
    </mesh>
  );
}

export default function Scene() {
  const [still, setStill] = useState(false);
  useEffect(() => setStill(matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return (
    <Canvas camera={{ position: [0, 0, 5] }} dpr={[1, 2]}>
      <Knot still={still} />
    </Canvas>
  );
}
