"use client";
import { useState } from "react";
import * as D from "@radix-ui/react-dialog";
import { Menu, X, User, Briefcase, Route, Sparkles, BookOpen, Mail, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  ["About", "#about", User],
  ["Work", "#work", Briefcase],
  ["Journey", "#journey", Route],
  ["Skills", "#skills", Sparkles],
  ["Blog", "#blog", BookOpen],
  ["Contact", "#contact", Mail],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header id="top" className="sticky top-0 z-30 px-3 pt-3 sm:px-6">
      <nav className="mx-auto flex h-14 max-w-5xl items-center gap-1 rounded-full border border-border bg-background/80 pl-5 pr-2 text-sm shadow-lg shadow-primary/10 backdrop-blur-md">
        <a href="#top" className="mr-auto font-bold tracking-tight">MB<span className="text-primary">.b</span></a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="rounded-full px-3.5 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
              {label}
            </a>
          ))}
        </div>
        <a
          href="mailto:Mehdibentaleb548@gmail.com"
          className="ml-2 hidden rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 lg:inline-flex"
        >
          Let’s talk
        </a>
        <ThemeToggle />
        <D.Root open={open} onOpenChange={setOpen}>
          <D.Trigger aria-label="Open menu" className="grid size-10 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground md:hidden">
            <Menu size={18} />
          </D.Trigger>
          <D.Portal>
            <D.Content aria-describedby={undefined} className="sheet fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background px-6 pb-8 pt-4">
              <div className="flex items-center justify-between">
                <D.Title className="text-lg font-bold">Menu</D.Title>
                <D.Close aria-label="Close menu" className="grid size-10 cursor-pointer place-items-center rounded-full bg-foreground text-background"><X size={18} /></D.Close>
              </div>
              <div className="mt-6">
                {links.map(([label, href, Icon], i) => (
                  <a key={href} href={href} onClick={() => setOpen(false)} style={{ animationDelay: `${i * 60}ms` }}
                    className="item flex items-center gap-4 border-b border-border py-4">
                    <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-primary"><Icon size={20} /></span>
                    <span className="flex-1 text-3xl font-bold tracking-tight">{label}</span>
                    <ArrowUpRight className="text-muted-foreground" />
                  </a>
                ))}
              </div>
              <a href="mailto:Mehdibentaleb548@gmail.com" className="mt-auto block rounded-full bg-primary py-4 text-center font-semibold text-primary-foreground">Let’s talk</a>
            </D.Content>
          </D.Portal>
        </D.Root>
      </nav>
    </header>
  );
}
