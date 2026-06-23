import { Award, ArrowUpRight } from "lucide-react";
import { certifications } from "../data/site";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 md:py-32 border-t border-border" data-testid="certifications-section">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="reveal">
          <p className="label-eyebrow mb-4">05 — Credentials</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-balance">
            Certifications & training.
          </h2>
        </div>

        <ul className="mt-10 divide-y divide-border border-y border-border reveal">
          {certifications.map((c, i) => (
            <li key={c.title} className="group">
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 py-5 hover:px-3 hover:bg-surface-hover transition-all rounded-md"
                data-testid={`certification-${i}`}
              >
                <Award
                  size={18}
                  className="text-primary shrink-0"
                  aria-hidden
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display text-lg tracking-tight truncate group-hover:text-primary transition-colors">
                    {c.title}
                  </p>
                  <p className="text-sm text-muted-foreground truncate">
                    {c.issuer}
                  </p>
                </div>
                <span className="hidden sm:inline-block text-xs font-mono text-muted-foreground">
                  {c.year}
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
