import { useState } from "react";
import axios from "axios";
import { Mail, Github, Linkedin, Code2, Send, Check, AlertTriangle, Loader2 } from "lucide-react";
import { profile } from "../data/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || form.message.trim().length < 5) {
      setStatus({ state: "error", msg: "Please fill in all fields (message must be at least 5 chars)." });
      return;
    }
    setStatus({ state: "loading", msg: "" });
    try {
      const res = await axios.post(`${API}/contact`, form, { timeout: 15000 });
      setStatus({ state: "success", msg: res.data?.message || "Thanks! I'll be in touch." });
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Something went wrong. Please try again in a moment.";
      setStatus({ state: "error", msg });
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-border" data-testid="contact-section">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="reveal">
            <p className="label-eyebrow mb-4">06 — Get in touch</p>
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-balance">
              Let&apos;s build <span className="italic text-primary">something good</span> together.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              I&apos;m open to data engineering roles, ML-focused work, and interesting
              freelance projects. Drop a message — I usually reply within a day.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 group"
                data-testid="contact-email-link"
              >
                <Mail size={16} className="text-primary" />
                <span className="font-mono text-sm group-hover:text-primary transition-colors">
                  {profile.email}
                </span>
              </a>
              <div className="flex items-center gap-4 pt-2">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
                  aria-label="GitHub"
                  data-testid="contact-social-github"
                >
                  <Github size={16} />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
                  aria-label="LinkedIn"
                  data-testid="contact-social-linkedin"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={profile.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
                  aria-label="LeetCode"
                  data-testid="contact-social-leetcode"
                >
                  <Code2 size={16} />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="reveal rounded-2xl border border-border bg-surface p-6 md:p-8 space-y-5"
            data-testid="contact-form"
            noValidate
          >
            {/* Honeypot field — hidden from humans */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                tabIndex={-1}
                autoComplete="off"
                id="website"
                name="website"
                value={form.website}
                onChange={onChange}
              />
            </div>

            <div>
              <label className="label-eyebrow mb-2 block" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Jane Doe"
                className="w-full rounded-md bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                required
                data-testid="contact-input-name"
              />
            </div>
            <div>
              <label className="label-eyebrow mb-2 block" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="you@company.com"
                className="w-full rounded-md bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                required
                data-testid="contact-input-email"
              />
            </div>
            <div>
              <label className="label-eyebrow mb-2 block" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={onChange}
                placeholder="Tell me a bit about the role / project…"
                className="w-full rounded-md bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition resize-none"
                required
                data-testid="contact-input-message"
              />
            </div>

            <button
              type="submit"
              disabled={status.state === "loading"}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-emerald-deep disabled:opacity-60 transition-colors w-full sm:w-auto"
              data-testid="contact-submit-btn"
            >
              {status.state === "loading" ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <Send size={16} /> Send message
                </>
              )}
            </button>

            {status.state === "success" && (
              <p
                className="text-sm text-primary flex items-center gap-2"
                role="status"
                data-testid="contact-success"
              >
                <Check size={14} /> {status.msg}
              </p>
            )}
            {status.state === "error" && (
              <p
                className="text-sm text-destructive flex items-center gap-2"
                role="alert"
                data-testid="contact-error"
              >
                <AlertTriangle size={14} /> {status.msg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
