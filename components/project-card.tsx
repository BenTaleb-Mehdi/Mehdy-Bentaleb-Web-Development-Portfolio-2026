"use client";
import { useState } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tilt } from "@/components/tilt";
import type { Project } from "@/lib/data";

function Shot({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return <div className="grid aspect-video place-items-center rounded-lg bg-secondary text-sm text-muted-foreground">Screenshot not available here</div>;
  return <img src={src} alt={alt} onError={() => setFailed(true)} className="aspect-video w-full rounded-lg bg-secondary object-cover object-top" />;
}

export function ProjectCard({ project: p, tone }: { project: Project; tone: string }) {
  const tags = <div className="mt-auto flex flex-wrap gap-1.5">{p.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>;
  return (
    <Dialog>
      <Tilt>
        <DialogTrigger className={`stack ${tone} flex w-full cursor-pointer flex-col p-7 text-left`}>
          <span className="text-3xl font-bold leading-tight tracking-tight">{p.title}</span>
          <span className="my-4 text-muted-foreground">{p.text}</span>
          {tags}
          <span className="mt-5 rounded-full bg-primary py-2.5 text-center text-sm font-medium text-primary-foreground">View project</span>
        </DialogTrigger>
      </Tilt>
      <DialogContent>
        <DialogTitle className="mb-4 text-xl font-bold">{p.title}</DialogTitle>
        <div className="space-y-3">{p.images.map((src) => <Shot key={src} src={src} alt={`${p.title} screenshot`} />)}</div>
        <DialogDescription className="my-4 text-muted-foreground">{p.text}</DialogDescription>
        {tags}
      </DialogContent>
    </Dialog>
  );
}
