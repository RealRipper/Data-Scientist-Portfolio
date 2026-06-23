import { FileText, ExternalLink } from "lucide-react";
import { papers } from "../data/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export default function Papers() {
  const empty = papers.length === 0;

  return (
    <section id="papers" className="py-24 md:py-32 border-t border-border" data-testid="papers-section">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="reveal">
          <p className="label-eyebrow mb-4">03 — Research</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-balance">
            Papers & publications.
          </h2>
        </div>

        {empty ? (
          <div
            className="reveal mt-12 rounded-2xl border border-dashed border-border bg-surface/60 p-10 text-center"
            data-testid="papers-empty"
          >
            <FileText className="mx-auto text-muted-foreground" />
            <p className="mt-4 font-display text-xl">Coming soon</p>
            <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
              I&apos;m currently working on a couple of write-ups around warehouse-native ML
              and LLM-driven analytics. Check back soon, or drop me a note to be notified.
            </p>
          </div>
        ) : (
          <div className="mt-10 reveal">
            <Accordion type="single" collapsible className="space-y-3">
              {papers.map((p, i) => (
                <AccordionItem
                  key={p.title}
                  value={`paper-${i}`}
                  className="rounded-xl border border-border bg-surface px-5 data-[state=open]:border-primary/40"
                  data-testid={`paper-item-${i}`}
                >
                  <AccordionTrigger className="hover:no-underline py-5">
                    <div className="flex-1 text-left">
                      <p className="text-xs font-mono text-muted-foreground">
                        {p.venue} · {p.year}
                      </p>
                      <p className="mt-1 font-display text-lg tracking-tight">
                        {p.title}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {p.authors}
                      </p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {p.abstract}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.links?.pdf && (
                        <a
                          href={p.links.pdf}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary"
                        >
                          <FileText size={12} /> PDF
                        </a>
                      )}
                      {p.links?.doi && (
                        <a
                          href={p.links.doi}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary"
                        >
                          <ExternalLink size={12} /> DOI
                        </a>
                      )}
                      {p.links?.arxiv && (
                        <a
                          href={p.links.arxiv}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary"
                        >
                          <ExternalLink size={12} /> arXiv
                        </a>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}
      </div>
    </section>
  );
}
