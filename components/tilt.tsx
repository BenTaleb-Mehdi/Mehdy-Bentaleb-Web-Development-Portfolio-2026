"use client";
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`transition-transform duration-200 motion-reduce:!transform-none ${className ?? ""}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        e.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
      }}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}>
      {children}
    </div>
  );
}
