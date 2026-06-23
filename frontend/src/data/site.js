// =====================================================================
// SITE CONFIG — edit this file to update content site-wide.
// =====================================================================
// Quick guide:
//  • Personal info & links → `profile`
//  • Skill chips by group  → `skills`
//  • Project cards         → `projects`
//  • Papers/Publications   → `papers` (leave [] to show "Coming soon")
//  • Blog cards            → `blog`
//  • Certifications        → `certifications`
// =====================================================================

export const profile = {
  name: "Ankit Singh",
  role: "Data Scientist",
  tagline: "I build ML systems and the reliable data pipelines that power them.",
  location: "Mumbai, India — open to remote / relocation",
  bio: "Data Scientist with deep data-engineering chops. I build ML models and the production pipelines that feed them — currently shipping data products at Cimpress (BuildASign) using DBT, Airflow, Snowflake, and Looker, where I cut DBT model runtimes from 45 minutes to 4. NIT Bhopal '25 (Mathematics & Data Science), Amazon ML Summer School alum, and completed the ML Specialization (DeepLearning.AI / Stanford).",
  blurb: "Lately I'm into: warehouse-native ML, recommender systems, LLM-driven analytics with Snowflake Cortex, and shipping models that hold up in production.",
  email: "ankitsingh.career@gmail.com",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/RealRipper",
    githubUser: "RealRipper",
    linkedin: "https://www.linkedin.com/in/ankitsingh-x/",
    leetcode: "https://leetcode.com/u/realripper/",
    leetcodeUser: "realripper",
    medium: "https://medium.com/",
    substack: "https://substack.com/",
  },
};

export const skills = [
  {
    group: "ML / AI",
    items: [
      "Supervised ML",
      "Unsupervised ML",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Recommender Systems",
      "LLMs",
      "Snowflake Cortex",
    ],
  },
  {
    group: "Languages",
    items: ["Python", "SQL"],
  },
  {
    group: "Data Engineering",
    items: ["Airflow", "Snowflake", "dbt", "Airbyte", "Looker", "ETL / ELT"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Cloud Data Warehousing", "Linux", "Docker"],
  },
];

// =====================================================================
// PROJECTS — add/remove/reorder freely. Each entry renders one card.
// =====================================================================
export const projects = [
  {
    title: "Amazon Clone with ML Recommendations",
    description:
      "Full-stack Amazon-style storefront powered by a hybrid recommender (collaborative + content-based) trained on user interactions. Personalized 'for you' rails, similar-item suggestions, and a clean catalog/checkout flow.",
    tags: ["Python", "ML", "Recsys", "React", "FastAPI"],
    repo: "https://github.com/RealRipper",
    demo: "https://amazon-clone-with-ml.vercel.app/",
    year: "2025",
  },
  {
    title: "Netflix Clone",
    description:
      "Streaming-style UI with dynamic browse rails, search, and rich movie metadata via TMDB. Built as a sandbox for testing recommendation strategies and content-based ranking.",
    tags: ["React", "TMDB", "Tailwind", "Recsys"],
    repo: "https://github.com/RealRipper",
    demo: "https://netflix-clone-gamma-sand-41.vercel.app/",
    year: "2025",
  },
  {
    title: "Cortex-powered Analytics Assistant",
    description:
      "Natural-language analytics layer over a Snowflake warehouse using Snowflake Cortex. Translates business questions into validated SQL with semantic guardrails and citation of source tables.",
    tags: ["Snowflake Cortex", "LLM", "SQL", "Streamlit"],
    repo: "https://github.com/RealRipper",
    demo: "",
    year: "2025",
  },
  {
    title: "Churn Prediction Pipeline",
    description:
      "End-to-end churn model with feature store in Snowflake, dbt-driven feature pipelines, scheduled batch scoring in Airflow, and drift monitoring dashboards in Looker.",
    tags: ["dbt", "Snowflake", "scikit-learn", "Airflow"],
    repo: "https://github.com/RealRipper",
    demo: "",
    year: "2024",
  },
  {
    title: "Realtime ELT Platform",
    description:
      "Production-grade ELT stack moving 50M+ rows/day from Postgres + SaaS sources into Snowflake via Airbyte, with dbt models powering Looker dashboards. Airflow orchestrates dependencies and SLA alerts. Optimized DBT models cut runtime from 45 mins → 4 mins.",
    tags: ["Airflow", "Snowflake", "dbt", "Airbyte", "Looker"],
    repo: "https://github.com/RealRipper",
    demo: "",
    year: "2025",
  },
];

// =====================================================================
// PAPERS / PUBLICATIONS — leave [] to show graceful "Coming soon".
// =====================================================================
export const papers = [
  // {
  //   title: "Sample paper title",
  //   authors: "A. Singh, et al.",
  //   venue: "Conference / Journal",
  //   year: "2025",
  //   abstract: "Short abstract...",
  //   links: { pdf: "", doi: "", arxiv: "" },
  // },
];

// =====================================================================
// BLOG — placeholder cards. Replace `url` with real article links.
// =====================================================================
export const blog = [
  {
    platform: "Medium",
    title: "Read my long-form writing",
    description:
      "Notes on data engineering, warehouse-native ML, and shipping reliable analytics.",
    url: "https://medium.com/",
  },
  {
    platform: "Substack",
    title: "Subscribe to my newsletter",
    description:
      "Occasional essays on data platforms, LLMs in analytics, and engineering craft.",
    url: "https://substack.com/",
  },
];

// =====================================================================
// CERTIFICATIONS
// =====================================================================
export const certifications = [
  {
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI / Stanford — Andrew Ng",
    year: "2024",
    url: "https://www.coursera.org/account/accomplishments/specialization/ZPBVK8YSC2FA",
  },
  {
    title: "Amazon ML Summer School",
    issuer: "Amazon",
    year: "2024",
    url: "https://drive.google.com/file/d/1qaZ7JtX0IGdPRY5mpVRj3HwZ7AI6iUlH/view?usp=sharing",
  },
  {
    title: "Additional ML Certification",
    issuer: "Coursework",
    year: "2024",
    url: "https://drive.google.com/file/d/1_NPpnVTdhN2Phj6e8m7iQ_SMUxoV0kqh/view?usp=drive_link",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "papers", label: "Papers" },
  { id: "blog", label: "Blog" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
