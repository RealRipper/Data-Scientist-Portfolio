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
  role: "Data Engineer",
  tagline: "I build reliable data pipelines and ML-driven systems.",
  location: "India — open to remote / relocation",
  bio: "Data Engineer specializing in scalable ETL/ELT pipelines and modern data platforms. I work across Airflow, Snowflake, dbt, Looker, and Airbyte, and I'm increasingly focused on applying machine learning to real-world data problems. NIT Bhopal '25 — Amazon ML Summer School alum.",
  blurb: "Lately I'm into: warehouse-native ML, LLM-driven analytics with Snowflake Cortex, and shipping data products that engineers and analysts actually trust.",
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
    group: "Data Engineering",
    items: ["Airflow", "Snowflake", "dbt", "Airbyte", "Looker", "ETL / ELT"],
  },
  {
    group: "Languages",
    items: ["Python", "SQL"],
  },
  {
    group: "ML / AI",
    items: [
      "Supervised ML",
      "Unsupervised ML",
      "Recommender Systems",
      "LLMs",
      "Snowflake Cortex",
    ],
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
    title: "Realtime ELT Platform",
    description:
      "Production-grade ELT stack moving 50M+ rows/day from Postgres + SaaS sources into Snowflake via Airbyte, with dbt models powering Looker dashboards. Airflow orchestrates dependencies and SLA alerts.",
    tags: ["Airflow", "Snowflake", "dbt", "Airbyte", "Looker"],
    repo: "https://github.com/RealRipper",
    demo: "",
    year: "2025",
  },
  {
    title: "Recommender System for E-commerce",
    description:
      "Hybrid collaborative + content-based recommender trained on 1M+ user interactions. Served via FastAPI with sub-50ms p95, including offline evaluation harness (NDCG@10, recall@K).",
    tags: ["Python", "PyTorch", "FastAPI", "Recsys"],
    repo: "https://github.com/RealRipper",
    demo: "",
    year: "2024",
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
