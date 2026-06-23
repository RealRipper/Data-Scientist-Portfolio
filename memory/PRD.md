# Ankit Singh — Portfolio PRD

## Original Problem Statement
Build a modern, full-stack personal portfolio website for Ankit Singh (Data Engineer) that
makes a strong first impression on technical recruiters. Single-page site with smooth-scroll
nav, dark/light theme (dark default), generous typography, deep-emerald accent, and a
working backend for the contact form.

## Stack & Architecture
- **Frontend**: React 19 + Tailwind + shadcn/ui (Accordion, etc.), framer-motion-free
  reveal-on-scroll via IntersectionObserver
- **Backend**: FastAPI + Motor/MongoDB
- **Fonts**: Fraunces (display), Manrope (body), JetBrains Mono (technical)
- **Accent**: Deep muted emerald (#059669-ish)

## Personas
1. **Recruiter / hiring manager** — scans hero, projects, contacts via form
2. **Engineer peer** — reads about-section, opens GitHub repos, papers
3. **Ankit** — edits `frontend/src/data/site.js` to update content

## Core Requirements (static)
- Hero with name, role, tagline, CTAs (Projects, Resume, Contact), social icons
- About with bio + skill chips + GitHub & LeetCode stats widgets
- Projects card grid with hover effects, tech tags, repo/demo links
- Papers section with collapsible abstracts ("Coming soon" when empty)
- Blog placeholder cards (Medium / Substack)
- Certifications mini-section
- Resume PDF download
- Contact form with honeypot + rate limit, stored in MongoDB
- Theme toggle (persisted), scroll progress bar, mobile nav
- SEO meta + Open Graph
- PostHog analytics hook (pre-existing in index.html)

## What's Implemented (2026-06-23)
- All sections + smooth-scroll nav
- Backend endpoints: `/api/health`, `/api/contact`, `/api/contact/count`, plus legacy `/api/status*`
- Rate limit 5/min per IP, honeypot via `website` field, spam silently dropped
- Resume served at `/resume.pdf` from `frontend/public/`
- Dark default theme + light toggle, persisted in localStorage
- Testing iteration 1: 100% pass (backend + frontend)

## Easy editing
- `/app/frontend/src/data/site.js` — profile, links, skills, projects, papers, blog, certifications
- Replace `/app/frontend/public/resume.pdf` to swap PDF
- To wire email later: add SendGrid/Resend in `/app/backend/server.py` inside `submit_contact`

## Backlog / Next Phase
**P1**
- Wire real email (Resend or SendGrid) once user adds an API key
- Replace placeholder Medium/Substack URLs with real ones
- Add real project repos / demo URLs

**P2**
- Replace stats widgets with native React components (graceful fallback if external services down)
- Add `og-image.png` to `/app/frontend/public/` for richer social previews
- Animate hero with framer-motion (currently CSS-only)
- Add visit analytics dashboard
