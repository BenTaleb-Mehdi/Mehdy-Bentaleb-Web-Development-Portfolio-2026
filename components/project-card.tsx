"use client";
import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tilt } from "@/components/tilt";
import type { Project } from "@/lib/data";

function Shot({ src, alt, className = "aspect-video w-full rounded-lg bg-secondary object-cover object-top" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return <div className="grid aspect-video place-items-center rounded-lg bg-secondary text-sm text-muted-foreground">Screenshot not available here</div>;
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={className} />;
}

export function ProjectCard({ project: p, tone }: { project: Project; tone: string }) {
  const [index, setIndex] = useState(0);
  const total = p.images.length;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);
  const tags = <div className="flex flex-wrap gap-1.5">{p.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>;

  return (
    <Dialog onOpenChange={(open) => { if (open) setIndex(0); }}>
      <Tilt className="h-full">
        <DialogTrigger className={`stack ${tone} group flex h-full w-full cursor-pointer flex-col overflow-hidden p-5 text-left transition-transform duration-200 hover:-translate-y-1`}>
          {p.images[0] && (
            <div className="mb-4 overflow-hidden rounded-xl border border-border/60">
              <Shot
                src={p.images[0]}
                alt={`${p.title} preview`}
                className="aspect-video w-full bg-secondary object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          )}
          <span className="text-xl font-bold leading-tight tracking-tight lg:text-2xl">{p.title}</span>
          <span className="my-3 text-sm text-muted-foreground">{p.text}</span>
          <div className="mt-auto pt-2">{tags}</div>
          <span className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary py-2.5 text-center text-sm font-medium text-primary-foreground">
            View project <ArrowUpRight size={15} />
          </span>
        </DialogTrigger>
      </Tilt>
      <DialogContent className="max-w-2xl">
        <DialogTitle className="mb-4 text-xl font-bold">{p.title}</DialogTitle>
        {total > 0 && (
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-xl border border-border bg-secondary">
              <Shot
                key={p.images[index]}
                src={p.images[index]}
                alt={`${p.title} screenshot ${index + 1}`}
                className="aspect-video w-full bg-secondary object-cover object-top"
              />
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous slide"
                    className="absolute left-2.5 top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-border bg-background/85 text-foreground shadow-md backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next slide"
                    className="absolute right-2.5 top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-border bg-background/85 text-foreground shadow-md backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
            {total > 1 && (
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {p.images.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${i === index ? "w-6 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"}`}
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {index + 1} / {total}
                </span>
              </div>
            )}
          </div>
        )}
        <DialogDescription className="my-4 text-muted-foreground">{p.text}</DialogDescription>
        {tags}
      </DialogContent>
    </Dialog>
  );
}
