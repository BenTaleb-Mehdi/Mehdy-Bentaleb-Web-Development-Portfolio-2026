"use client";
import { useState } from "react";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { blogPosts, type BlogPost } from "@/lib/blogData";

type Lang = "en" | "fr" | "es";

function renderArticle(markdown: string) {
  return markdown
    .trim()
    .split(/\n\n+/)
    .map((block, idx) => {
      const text = block.trim();
      if (text.startsWith("# ")) return <h3 key={idx} className="text-xl font-bold tracking-tight">{text.slice(2)}</h3>;
      if (text.startsWith("## ")) return <h4 key={idx} className="pt-2 text-base font-semibold text-foreground">{text.slice(3)}</h4>;
      return <p key={idx} className="text-sm leading-relaxed text-muted-foreground">{text.replace(/\*\*(.*?)\*\*/g, "$1")}</p>;
    });
}

function BlogCard({ post }: { post: BlogPost }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="group flex h-full cursor-pointer flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Calendar size={13} />{post.date}</span>
              <span className="inline-flex items-center gap-1"><Clock size={13} />{post.readTime}</span>
            </div>
            <h3 className="text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-primary">{post.title.en}</h3>
            <p className="mt-2.5 line-clamp-3 text-sm text-muted-foreground">{post.description.en}</p>
          </div>
          <div className="mt-5 flex items-end justify-between gap-3 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.slice(0, 2).map((tag) => <Badge key={tag}>{tag}</Badge>)}
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary">
              Read <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <div className="flex gap-1 rounded-full border border-border p-0.5 text-xs">
            {(["en", "fr", "es"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`cursor-pointer rounded-full px-2.5 py-1 font-medium uppercase transition-colors ${lang === code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
        <DialogTitle className="text-2xl font-bold leading-snug">{post.title[lang]}</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-muted-foreground">{post.description[lang]}</DialogDescription>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
        </div>
        <div className="mt-5 space-y-3 border-t border-border pt-4">
          {renderArticle(post.content[lang])}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function BlogSection() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
    </div>
  );
}
