import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { projects } from "../data/site";

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 border-t border-border" data-testid="projects-section">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="reveal flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="label-eyebrow mb-4">02 — Selected work</p>
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-balance">
              Projects I&apos;ve built &amp; shipped.
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm">
            A small selection — full archive on{" "}
            <a
              href={projects[0]?.repo || "#"}
              className="text-foreground hover:text-primary underline-offset-4 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            .
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="reveal group relative rounded-2xl border border-border bg-surface p-6 md:p-7 hover-lift hover:border-primary/50"
              data-testid={`project-card-${i}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-muted-foreground">
                    {p.year}
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl tracking-tight group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub repository"
                      className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
                      data-testid={`project-${i}-repo-link`}
                    >
                      <Github size={15} />
                    </a>
                  )}
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Live demo"
                      className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
                      data-testid={`project-${i}-demo-link`}
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                {p.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex px-2 py-0.5 rounded text-[11px] font-mono border border-border text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <ArrowUpRight
                aria-hidden
                size={16}
                className="absolute top-6 right-6 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 text-primary transition-all duration-300"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
