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
  bio: "Data Scientist focused on building ML systems and the data pipelines that power them. I graduated from NIT Bhopal in 2025 with a B.Tech in Mathematics & Data Science, and I'm equally comfortable with the math behind a model and the engineering needed to put it in production — across Python, scikit-learn, TensorFlow, Snowflake, Airflow, and dbt. Amazon ML Summer School '24 alum and completed the ML Specialization (DeepLearning.AI / Stanford, Andrew Ng).",
  blurb: "Lately I'm into: recommender systems, warehouse-native ML, LLM-driven analytics with Snowflake Cortex, and shipping models that hold up under real production traffic.",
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
    group: "Languages",
    items: ["Python", "SQL", "C++", "JavaScript"],
  },
  {
    group: "ML / AI",
    items: [
      "Scikit-learn",
      "TensorFlow",
      "NumPy",
      "Pandas",
      "Deep Learning",
      "NLP",
      "Recommender Systems",
      "TF-IDF",
      "Cosine Similarity",
      "LLMs",
      "Snowflake Cortex",
    ],
  },
  {
    group: "Data Engineering",
    items: ["Snowflake", "Airflow", "dbt", "AWS Redshift", "Spark", "Hadoop", "GitLab CI/CD"],
  },
  {
    group: "Frameworks & Apps",
    items: ["Flask", "Streamlit", "React", "Looker", "LookML"],
  },
  {
    group: "Cloud & Tools",
    items: ["AWS (S3, SageMaker, EC2)", "Docker", "Git", "Vercel", "Postman"],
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
      "Production-grade ELT stack moving 50M+ rows/day from Postgres + SaaS sources into Snowflake via Airbyte, with dbt models powering Looker dashboards. Airflow orchestrates dependencies and SLA alerts.",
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
  { id: "certifications", label: "Certs" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];
