import SectionHeading from "@/components/ui/SectionHeading";

const SKILL_GROUPS = [
  {
    category: "Frontend",
    skills: [
      { name: "React / Next.js",      level: 98 },
      { name: "TypeScript",           level: 95 },
      { name: "Tailwind CSS",         level: 97 },
      { name: "Framer Motion",        level: 88 },
      { name: "HTML & Accessibility", level: 99 },
    ],
  },
  {
    category: "Backend & Data",
    skills: [
      { name: "Node.js / Express",  level: 88 },
      { name: "REST APIs",          level: 92 },
      { name: "MySQL / PostgreSQL", level: 85 },
      { name: "Prisma ORM",        level: 90 },
      { name: "Redis",             level: 75 },
    ],
  },
  {
    category: "Tooling & DevOps",
    skills: [
      { name: "Git & CI/CD",     level: 93 },
      { name: "Vercel / AWS",    level: 87 },
      { name: "Docker",          level: 80 },
      { name: "Lighthouse / Web Vitals", level: 95 },
      { name: "Figma",           level: 88 },
    ],
  },
];

const TECH_ICONS = [
  { name: "React",      icon: "⚛️" },
  { name: "Next.js",    icon: "▲" },
  { name: "TypeScript", icon: "TS" },
  { name: "Tailwind",   icon: "~" },
  { name: "Node.js",    icon: "⬡" },
  { name: "MySQL",      icon: "🐬" },
  { name: "Prisma",     icon: "◈" },
  { name: "Git",        icon: "⎇" },
  { name: "Figma",      icon: "✦" },
  { name: "Vercel",     icon: "▲" },
  { name: "Docker",     icon: "🐳" },
  { name: "Redis",      icon: "◉" },
];

export default function SkillsSection() {
  return (
    <section aria-label="Skills and technologies" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Expertise"
          title="Skills & Technologies"
          subtitle="A broad and deep technical foundation built over years of professional practice."
          className="mb-14"
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-16">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-surface-400/30 bg-surface-700/30 p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-5">
                {group.category}
              </h3>
              <div className="space-y-4">
                {group.skills.map(({ name, level }) => (
                  <div key={name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-text-secondary">{name}</span>
                      <span className="text-xs font-semibold text-brand-400">{level}%</span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${name} proficiency: ${level}%`}
                      className="h-1.5 rounded-full bg-surface-500 overflow-hidden"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
                        style={{ width: `${level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech icon cloud */}
        <div className="flex flex-wrap justify-center gap-3">
          {TECH_ICONS.map(({ name, icon }) => (
            <div
              key={name}
              className="flex items-center gap-2 rounded-xl border border-surface-400/30 bg-surface-700/30 px-4 py-2.5 hover:border-brand-500/40 hover:bg-surface-600/40 transition-all duration-200"
            >
              <span aria-hidden="true" className="text-base font-mono text-brand-400 w-5 text-center">{icon}</span>
              <span className="text-sm font-medium text-text-secondary">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
