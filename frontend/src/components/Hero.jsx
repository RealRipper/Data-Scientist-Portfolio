import { ArrowRight, Download, Github, Linkedin, Code2, MapPin } from "lucide-react";
import { profile } from "../data/site";

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden"
      data-testid="hero-section"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, hsl(var(--primary) / 0.18), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, hsl(var(--primary) / 0.08), transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative">
        <div className="reveal">
          <p className="label-eyebrow mb-6 flex items-center gap-2" data-testid="hero-eyebrow">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span>Available for new opportunities</span>
          </p>

          <h1
            className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance max-w-4xl"
            data-testid="hero-heading"
          >
            <span className="block">{profile.name}.</span>
            <span className="block mt-2 text-muted-foreground">
              {profile.role}{" "}
              <span className="italic text-primary">crafting</span> data systems
              that scale.
            </span>
          </h1>

          <p
            className="mt-8 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed"
            data-testid="hero-tagline"
          >
            {profile.tagline} I work across Airflow, Snowflake, dbt, and the modern
            ML stack to ship analytics and data products engineers actually trust.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-emerald-deep transition-colors"
              data-testid="hero-cta-projects"
            >
              View projects
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              data-testid="hero-cta-resume"
            >
              <Download size={16} />
              Download résumé
            </a>
            <button
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="hero-cta-contact"
            >
              Contact me <ArrowRight size={14} />
            </button>
          </div>

          <div className="mt-12 flex items-center gap-5 text-muted-foreground">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-primary transition-colors hover:-translate-y-0.5 inline-block"
              data-testid="hero-social-github"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-primary transition-colors hover:-translate-y-0.5 inline-block"
              data-testid="hero-social-linkedin"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profile.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              className="hover:text-primary transition-colors hover:-translate-y-0.5 inline-block"
              data-testid="hero-social-leetcode"
            >
              <Code2 size={20} />
            </a>
            <span className="text-xs font-mono inline-flex items-center gap-1.5 text-muted-foreground/70 ml-2">
              <MapPin size={12} /> {profile.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
