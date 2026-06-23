import { profile, skills } from "../data/site";
import { useTheme } from "../lib/theme";

export default function About() {
  const { theme } = useTheme();
  // GitHub Readme Stats — themed via query params
  const ghTheme = theme === "dark" ? "transparent" : "default";
  const ghParams = `username=${profile.socials.githubUser}&show_icons=true&hide_border=true&bg_color=00000000&title_color=059669&icon_color=059669&text_color=${theme === "dark" ? "9BAE9D" : "475569"}`;
  const ghStatsUrl = `https://github-readme-stats.vercel.app/api?${ghParams}`;
  const ghLangsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=${profile.socials.githubUser}&layout=compact&hide_border=true&bg_color=00000000&title_color=059669&text_color=${theme === "dark" ? "9BAE9D" : "475569"}`;
  const ghStreakUrl = `https://github-readme-streak-stats.herokuapp.com/?user=${profile.socials.githubUser}&hide_border=true&background=00000000&ring=059669&fire=059669&currStreakLabel=059669&sideLabels=${theme === "dark" ? "9BAE9D" : "475569"}&dates=${theme === "dark" ? "9BAE9D" : "475569"}&stroke=${theme === "dark" ? "9BAE9D" : "475569"}&currStreakNum=${theme === "dark" ? "F4F7F5" : "0F172A"}&sideNums=${theme === "dark" ? "F4F7F5" : "0F172A"}`;
  const lcUrl = `https://leetcard.jacoblin.cool/${profile.socials.leetcodeUser}?theme=${theme === "dark" ? "dark" : "light"}&font=JetBrains%20Mono&ext=heatmap`;

  return (
    <section id="about" className="py-24 md:py-32 border-t border-border" data-testid="about-section">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="reveal">
          <p className="label-eyebrow mb-4">01 — About</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight max-w-2xl text-balance">
            Building the plumbing behind <span className="italic text-primary">good decisions</span>.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 reveal">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {profile.bio}
            </p>
            <p className="mt-5 text-base text-muted-foreground leading-relaxed">
              {profile.blurb}
            </p>

            <div className="mt-10 space-y-6">
              {skills.map((g) => (
                <div key={g.group} data-testid={`skills-group-${g.group.replace(/\s+/g, "-").toLowerCase()}`}>
                  <p className="label-eyebrow mb-3">{g.group}</p>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono border border-border bg-surface hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all cursor-default"
                        data-testid={`skill-chip-${s.replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 reveal">
            <div className="rounded-2xl border border-border bg-surface p-6 hover-lift">
              <p className="label-eyebrow mb-4">GitHub — @{profile.socials.githubUser}</p>
              <img
                src={ghStatsUrl}
                alt="GitHub stats"
                className="w-full"
                loading="lazy"
                data-testid="github-stats-img"
              />
              <img
                src={ghStreakUrl}
                alt="GitHub streak"
                className="w-full mt-2"
                loading="lazy"
                data-testid="github-streak-img"
              />
              <img
                src={ghLangsUrl}
                alt="GitHub top languages"
                className="w-full mt-2"
                loading="lazy"
                data-testid="github-langs-img"
              />
            </div>
            <div className="mt-6 rounded-2xl border border-border bg-surface p-6 hover-lift">
              <p className="label-eyebrow mb-4">LeetCode — @{profile.socials.leetcodeUser}</p>
              <img
                src={lcUrl}
                alt="LeetCode stats"
                className="w-full"
                loading="lazy"
                data-testid="leetcode-stats-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
