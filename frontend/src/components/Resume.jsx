import { Download, FileText, ExternalLink } from "lucide-react";
import { profile } from "../data/site";

export default function Resume() {
  return (
    <section
      id="resume"
      className="py-24 md:py-32 border-t border-border"
      data-testid="resume-section"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="reveal">
          <p className="label-eyebrow mb-4">06 — Résumé</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-balance">
            Grab my résumé.
          </h2>
        </div>

        <div className="reveal mt-12 grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Inline preview */}
          <div
            className="md:col-span-3 rounded-2xl border border-border bg-surface overflow-hidden"
            data-testid="resume-preview"
          >
            <div className="aspect-[4/5] w-full bg-background">
              <object
                data={`${profile.resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
                type="application/pdf"
                className="w-full h-full"
                aria-label="Resume PDF preview"
              >
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-center p-6">
                  <FileText size={28} className="text-primary" />
                  <p className="text-sm text-muted-foreground">
                    Inline preview unavailable in this browser. Use the download
                    button on the right.
                  </p>
                </div>
              </object>
            </div>
          </div>

          {/* Actions card */}
          <div className="md:col-span-2 rounded-2xl border border-border bg-surface p-6 md:p-8 flex flex-col">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-md bg-primary/10 text-primary inline-flex items-center justify-center shrink-0">
                <FileText size={18} />
              </div>
              <div>
                <p className="font-display text-lg tracking-tight">
                  {profile.name} — Résumé
                </p>
                <p className="text-xs font-mono text-muted-foreground mt-0.5">
                  PDF · updated recently
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
              The latest version of my résumé covering data engineering &amp;
              data science experience, projects, and stack. Recruiters &amp;
              hiring managers — feel free to grab a copy.
            </p>

            <div className="mt-auto pt-8 flex flex-col gap-3">
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-emerald-deep transition-colors"
                data-testid="resume-download-btn"
              >
                <Download size={16} /> Download résumé (PDF)
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
                data-testid="resume-open-btn"
              >
                <ExternalLink size={16} /> Open in new tab
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                Prefer email?
              </p>
              <a
                href={`mailto:${profile.email}?subject=Hiring%20enquiry%20—%20${encodeURIComponent(
                  profile.name
                )}`}
                className="mt-1 inline-block text-sm font-mono hover:text-primary transition-colors"
                data-testid="resume-email-link"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
