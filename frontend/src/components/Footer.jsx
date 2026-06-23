import { ArrowUp, Github, Linkedin, Code2, Mail } from "lucide-react";
import { profile, navLinks } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-border" data-testid="site-footer">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-2xl tracking-tight">
            {profile.name}
            <span className="text-primary">.</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground max-w-xs">
            {profile.role} — building data systems that scale.
          </p>
        </div>

        <div>
          <p className="label-eyebrow mb-3">Navigate</p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-eyebrow mb-3">Find me</p>
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail size={15} />
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github size={15} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} />
            </a>
            <a
              href={profile.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="LeetCode"
            >
              <Code2 size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between flex-wrap gap-3">
          <p className="text-xs font-mono text-muted-foreground">
            © {year} {profile.name}. All rights reserved.
          </p>
          <button
            onClick={top}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
            data-testid="back-to-top-btn"
          >
            Back to top <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
