import { Monitor, Layers, Search, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SpreadName, DrawLine } from "@/components/scroll-fx";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { projects, timeline, skills, site, about, services, hobbies } from "@/lib/data";

const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="mb-6 text-3xl font-bold tracking-tight">{children}</h2>;

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-clip mx-auto max-w-5xl space-y-24 px-5 py-16">
        <section className="grid items-center gap-x-10 gap-y-4 md:grid-cols-2">
          <div>
            <h1 className="text-5xl font-bold leading-tight tracking-tight">Hi, I’m Mehdi. I build robust web applications.</h1>
            <p className="my-6 text-muted-foreground">Full-stack developer in Tangier, working with Laravel and modern frontend technologies.</p>
            
          </div>
          <div className="md:col-start-2 md:row-span-2 md:row-start-1"><HeroVisual /></div>
          <div className="grid grid-cols-2 md:col-start-1 md:self-start gap-3 sm:flex sm:flex-wrap">
              <Button asChild><a href="#work">See my work</a></Button>
              <Button asChild variant="outline"><a href={`${site}/cv.pdf`}>Open CV</a></Button>
              <Button asChild variant="outline"><a href="https://github.com/BenTaleb-Mehdi">GitHub</a></Button>
              <Button asChild variant="outline"><a href="https://www.linkedin.com/in/mehdi-bentaleb">LinkedIn</a></Button>
            </div>
        </section>
        <SpreadName />
        <Reveal from="up">
        <section id="about">
          <H2>About me</H2>
          <div className="space-y-3 text-lg text-muted-foreground">{about.map((t) => <p key={t}>{t}</p>)}</div>
        </section>
        </Reveal>
        <Reveal from="left">
        <section id="services">
          <H2>What I do</H2>
          <div className="mx-auto flex max-w-2xl flex-col gap-6">
            {services.map(([t, x], i) => {
              const Icon = [Monitor, Layers, Search, Languages][i];
              return (
                <div key={t} className={`stack sticky p-7 ${["", "s1", "s2"][i % 3]}`} style={{ top: 84 + i * 12 }}>
                  <span className="chip mb-4"><Icon size={22} /></span>
                  <h3 className="text-3xl font-bold">{t}</h3>
                  <p className="mt-3 text-muted-foreground">{x}</p>
                </div>
              );
            })}
          </div>
        </section>
        </Reveal>
        <Reveal from="right">
        <section id="work">
          <H2>Selected work</H2>
          <div className="mx-auto flex max-w-2xl flex-col gap-6">
            {projects.map((p, i) => (
              <div key={p.title} className="sticky" style={{ top: 84 + i * 12 }}>
                <ProjectCard project={p} tone={["", "s1", "s2"][i % 3]} />
              </div>
            ))}
          </div>
        </section>
        </Reveal>
        <Reveal from="zoom">
        <section id="journey">
          <H2>My journey</H2>
          <DrawLine><div className="space-y-4">
            {timeline.map(([date, role, place, text]) => (
              <Card key={role}>
                <p className="text-sm text-muted-foreground">{date}</p>
                <h3 className="font-semibold">{role}</h3>
                <p className="text-sm text-primary">{place}</p>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </Card>
            ))}
          </div></DrawLine>
        </section>
        </Reveal>
        <Reveal from="up">
        <section id="skills">
          <H2>Skills</H2>
          <div className="flex flex-wrap gap-2">{skills.map((s) => <Badge key={s}>{s}</Badge>)}</div>
        </section>
        </Reveal>
        <Reveal from="left">
        <section id="hobbies">
          <H2>Beyond code</H2>
          <div className="grid gap-4 sm:grid-cols-3">
            {hobbies.map(([icon, t, x]) => <Card key={t}><p className="text-3xl">{icon}</p><h3 className="mt-3 font-semibold">{t}</h3><p className="text-sm text-muted-foreground">{x}</p></Card>)}
          </div>
        </section>
        </Reveal>
        <Reveal from="right">
        <section id="contact" className="text-center">
          <H2>Let’s work together</H2>
          <Button asChild><a href="mailto:Mehdibentaleb548@gmail.com">Email me</a></Button>
          <p className="mt-6 text-sm text-muted-foreground"><a href={`${site}/blog`}>Read my blog</a></p>
        </section>
        </Reveal>
      </main>
    </>
  );
}
