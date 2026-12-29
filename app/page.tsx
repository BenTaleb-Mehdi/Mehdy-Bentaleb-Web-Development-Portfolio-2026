import { Code2, Database, TrendingUp, Globe, Trophy, Headphones, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SpreadName, DrawLine } from "@/components/scroll-fx";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { BlogSection } from "@/components/blog-section";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { projects, timeline, skills, site, about, services, hobbies } from "@/lib/data";

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-8 text-3xl font-bold tracking-tight lg:text-4xl">{children}</h2>
);

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-7xl space-y-24 overflow-x-clip px-5 py-12 sm:px-6 lg:space-y-32 lg:px-8 lg:py-20">
        <section className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Hi, I’m Mehdi. I build robust web applications.
            </h1>
            <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
              Full-stack developer in Tangier, working with Laravel and modern frontend technologies.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 sm:flex sm:flex-wrap">
              <Button asChild><a href="#work">See my work</a></Button>
              <Button asChild variant="outline"><a href={`${site}/cv.pdf`} target="_blank" rel="noreferrer">Open CV</a></Button>
              <Button asChild variant="outline"><a href="https://github.com/BenTaleb-Mehdi" target="_blank" rel="noreferrer">GitHub</a></Button>
              <Button asChild variant="outline"><a href="https://www.linkedin.com/in/mehdi-bentaleb" target="_blank" rel="noreferrer">LinkedIn</a></Button>
            </div>
          </div>
          <div className="w-full"><HeroVisual /></div>
        </section>

        <SpreadName />

        <Reveal from="up">
          <section id="about" className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-4">
              <H2>About me</H2>
              <p className="text-sm text-muted-foreground">Tangier &amp; Tétouan, Morocco</p>
            </div>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground lg:col-span-8">
              {about.map((t) => <p key={t}>{t}</p>)}
            </div>
          </section>
        </Reveal>

        <Reveal from="left">
          <section id="services">
            <H2>What I do</H2>
            <div className="grid gap-6 md:grid-cols-2">
              {services.map(([t, x], i) => {
                const Icon = [Code2, Database, TrendingUp, Globe][i];
                return (
                  <div
                    key={t}
                    className={`stack max-md:sticky flex flex-col gap-5 p-6 sm:flex-row sm:items-start lg:p-7 ${["", "s1", "s2"][i % 3]}`}
                    style={{ top: 84 + i * 12 }}
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border/80 bg-secondary text-primary">
                      <Icon size={22} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight">{t}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:text-base">{x}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </Reveal>

        <Reveal from="right">
          <section id="work">
            <H2>Selected work</H2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <div key={p.title} className="max-md:sticky h-full" style={{ top: 84 + i * 12 }}>
                  <ProjectCard project={p} tone={["", "s1", "s2"][i % 3]} />
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal from="zoom">
          <section id="journey">
            <H2>My journey</H2>
            <DrawLine>
              <div className="space-y-4">
                {timeline.map(([date, role, place, text]) => (
                  <Card key={role} className="grid gap-2 md:grid-cols-[210px_1fr] md:items-start md:gap-6">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{date}</p>
                      <p className="mt-0.5 text-sm font-semibold text-primary">{place}</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">{role}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </DrawLine>
          </section>
        </Reveal>

        <Reveal from="up">
          <section id="skills">
            <H2>Skills</H2>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal from="up">
          <section id="blog">
            <H2>Latest articles</H2>
            <BlogSection />
          </section>
        </Reveal>

        <Reveal from="left">
          <section id="hobbies">
            <H2>Beyond code</H2>
            <div className="grid gap-6 sm:grid-cols-3">
              {hobbies.map(([, t, x], i) => {
                const Icon = [Trophy, Headphones, Plane][i] ?? Trophy;
                return (
                  <Card
                    key={t}
                    className="group flex flex-col justify-between gap-4 rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl border border-border/80 bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon size={22} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight">{t}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{x}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        </Reveal>

        <Reveal from="right">
          <section id="contact" className="rounded-3xl border border-border bg-secondary/40 px-6 py-12 text-center lg:py-16">
            <H2>Let’s work together</H2>
            <p className="mx-auto mb-6 max-w-md text-sm text-muted-foreground">
              Available for full-stack web development, freelance projects, and engineering roles.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild><a href="mailto:Mehdibentaleb548@gmail.com">Email me</a></Button>
              <Button asChild variant="outline"><a href="https://www.linkedin.com/in/mehdi-bentaleb" target="_blank" rel="noreferrer">LinkedIn</a></Button>
            </div>
          </section>
        </Reveal>
      </main>
      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <a href="#top" className="text-lg font-bold tracking-tight">MB<span className="text-primary">.b</span></a>
            <p className="mt-1 text-sm text-muted-foreground">Full-Stack Web Developer — Tangier, Morocco</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground">About</a>
            <a href="#work" className="hover:text-foreground">Work</a>
            <a href="#journey" className="hover:text-foreground">Journey</a>
            <a href="#skills" className="hover:text-foreground">Skills</a>
            <a href="#blog" className="hover:text-foreground">Blog</a>
            <a href="#contact" className="hover:text-foreground">Contact</a>
          </nav>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <a href="https://github.com/BenTaleb-Mehdi" target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a>
            <a href="https://www.linkedin.com/in/mehdi-bentaleb" target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>
            <a href={`${site}/cv.pdf`} target="_blank" rel="noreferrer" className="hover:text-foreground">CV</a>
            <span>© {new Date().getFullYear()} Mehdi Bentaleb</span>
          </div>
        </div>
      </footer>
    </>
  );
}
