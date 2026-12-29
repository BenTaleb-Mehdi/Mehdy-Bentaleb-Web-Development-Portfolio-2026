"use client";
import { useTheme } from "next-themes";
import { SunMoon } from "lucide-react";
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button aria-label="Change theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-card">
      <SunMoon size={18} />
    </button>
  );
}
