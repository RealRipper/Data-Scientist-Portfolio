import { ArrowUpRight, BookOpen } from "lucide-react";
import { blog } from "../data/site";

export default function Blog() {
  return (
    <section id="blog" className="py-24 md:py-32 border-t border-border" data-testid="blog-section">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="reveal">
          <p className="label-eyebrow mb-4">04 — Writing</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-balance">
            From the blog.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl">
            Long-form notes on data engineering, ML, and the craft of shipping reliable
            analytics products.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 reveal">
          {blog.map((b, i) => (
            <a
              key={b.platform}
              href={b.url}
              target="_blank"
              rel="noreferrer"
              className="group relative rounded-2xl border border-border bg-surface p-6 md:p-7 hover-lift hover:border-primary/50"
              data-testid={`blog-card-${i}`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <BookOpen size={13} /> {b.platform}
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                />
              </div>
              <h3 className="mt-3 font-display text-xl tracking-tight group-hover:text-primary transition-colors">
                {b.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
