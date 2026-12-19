import React from "react";
import { Container } from "@/components/layout/Container";

interface SkillItem {
  name: string;
  icon: React.JSX.Element;
}

interface SkillCategory {
  title: string;
  subtitle: string;
  description: string;
  icon: React.JSX.Element;
  skills: SkillItem[];
}

function TechIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-sky-400/90 transition-colors duration-200 group-hover/skill:text-sky-300"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    subtitle: "Web Interfaces",
    description:
      "Responsive layouts, component-driven UIs, and modern styling for web applications.",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
    skills: [
      {
        name: "HTML",
        icon: (
          <TechIcon>
            <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" />
            <path d="M8 8h8l-.5 4H9l.3 3 2.7.8 2.7-.8.2-1.5" />
          </TechIcon>
        ),
      },
      {
        name: "CSS",
        icon: (
          <TechIcon>
            <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" />
            <path d="M8 8h8l-1 4H9.5l5 0-.4 3.2L12 16l-2.1-.8" />
          </TechIcon>
        ),
      },
      {
        name: "JavaScript",
        icon: (
          <TechIcon>
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M10 10v5a2 2 0 01-2 2M14 15.5c.5.7 1.3 1 2.2 1 1.1 0 1.8-.6 1.8-1.4 0-1-.8-1.3-2-1.7-1.1-.4-1.8-.8-1.8-1.7 0-.9.8-1.5 1.9-1.5.9 0 1.6.3 2 .9" />
          </TechIcon>
        ),
      },
      {
        name: "TypeScript",
        icon: (
          <TechIcon>
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M7.5 10.5h4M9.5 10.5V17M14 15.5c.4.6 1.1 1 2 1s1.6-.5 1.6-1.3c0-.9-.7-1.2-1.7-1.5-1-.3-1.7-.7-1.7-1.5 0-.8.7-1.4 1.7-1.4.8 0 1.4.3 1.8.8" />
          </TechIcon>
        ),
      },
      {
        name: "React",
        icon: (
          <TechIcon>
            <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
          </TechIcon>
        ),
      },
      {
        name: "Next.js",
        icon: (
          <TechIcon>
            <circle cx="12" cy="12" r="9" />
            <path d="M9 15.5V8.5l6.8 8.7M15 8.5v4.2" />
          </TechIcon>
        ),
      },
      {
        name: "Tailwind CSS",
        icon: (
          <TechIcon>
            <path d="M6 10c1.2-2.4 3.2-3.5 5.8-2.8 1.5.4 2.3 1.4 3.1 2.2 1 1 1.8 1.4 3.1.6-.6 1.8-2 2.8-4 2.8-1.5 0-2.5-.7-3.4-1.6-.9-.9-1.8-1.4-3-.8-.7.3-1.2.9-1.6 1.6M4 15.5c1.2-2.4 3.2-3.5 5.8-2.8 1.5.4 2.3 1.4 3.1 2.2 1 1 1.8 1.4 3.1.6-.6 1.8-2 2.8-4 2.8-1.5 0-2.5-.7-3.4-1.6-.9-.9-1.8-1.4-3-.8-.7.3-1.2.9-1.6 1.6" />
          </TechIcon>
        ),
      },
    ],
  },
  {
    title: "Backend",
    subtitle: "Server & APIs",
    description:
      "Server-side application logic, routing architecture, and clean API endpoints.",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
        />
      </svg>
    ),
    skills: [
      {
        name: "Node.js",
        icon: (
          <TechIcon>
            <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" />
            <path d="M9.5 14.5v-5l5 5v-5" />
          </TechIcon>
        ),
      },
      {
        name: "Express.js",
        icon: (
          <TechIcon>
            <path d="M4 8l4 8M8 8l-4 8M13 8h6M13 12h4.5M13 16h6" />
          </TechIcon>
        ),
      },
      {
        name: "REST APIs",
        icon: (
          <TechIcon>
            <path d="M8 9l3 3-3 3M13 15h3" />
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
          </TechIcon>
        ),
      },
    ],
  },
  {
    title: "Database",
    subtitle: "Data Persistence",
    description:
      "Schema modeling, querying, and cloud data storage across SQL and NoSQL systems.",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
        />
      </svg>
    ),
    skills: [
      {
        name: "MongoDB",
        icon: (
          <TechIcon>
            <path d="M12 3c3.5 3.8 5 7 5 10.2a5 5 0 01-10 0C7 10 8.5 6.8 12 3z" />
            <path d="M12 10v11" />
          </TechIcon>
        ),
      },
      {
        name: "PostgreSQL",
        icon: (
          <TechIcon>
            <ellipse cx="12" cy="6.5" rx="7" ry="2.5" />
            <path d="M5 6.5v11c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-11" />
            <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
          </TechIcon>
        ),
      },
      {
        name: "Firebase",
        icon: (
          <TechIcon>
            <path d="M6.5 17.5L9 4.5l3.2 5.2L16.5 6l1 11.5L12 20.5l-5.5-3z" />
          </TechIcon>
        ),
      },
    ],
  },
  {
    title: "Mobile Development",
    subtitle: "Cross-Platform & Android",
    description:
      "Cross-platform mobile apps and native Android experiences with responsive UI.",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
        />
      </svg>
    ),
    skills: [
      {
        name: "Flutter",
        icon: (
          <TechIcon>
            <path d="M13.5 3L5 11.5l2.6 2.6L18.7 3h-5.2z" />
            <path d="M13.5 11.5L9.2 15.8l4.3 4.2h5.2l-4.2-4.2 4.2-4.3h-5.2z" />
          </TechIcon>
        ),
      },
      {
        name: "Dart",
        icon: (
          <TechIcon>
            <path d="M5 9.5L11.5 3H18l3 3v11l-3 3H8.5L5 16.5v-7z" />
            <path d="M9 12l4 4h4" />
          </TechIcon>
        ),
      },
      {
        name: "Android Development",
        icon: (
          <TechIcon>
            <path d="M6 12a6 6 0 0112 0v5a1 1 0 01-1 1H7a1 1 0 01-1-1v-5z" />
            <path d="M9 5.5L7.5 3.5M15 5.5l1.5-2M9.5 10h.01M14.5 10h.01M6 12h12" />
          </TechIcon>
        ),
      },
    ],
  },
  {
    title: "Programming",
    subtitle: "Core Languages",
    description:
      "General-purpose programming for problem solving, scripting, and object-oriented software.",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M8 9l3 3-3 3m5 0h3M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"
        />
      </svg>
    ),
    skills: [
      {
        name: "Python",
        icon: (
          <TechIcon>
            <path d="M12 3c-3 0-4 1.2-4 3v2h4v1H6.5C4.6 9 4 10.4 4 12.5S4.6 16 6.5 16H8v-2c0-1.6 1.3-2.5 3-2.5h3c1.4 0 2.5-1 2.5-2.5V6c0-1.8-1.2-3-4.5-3z" />
            <path d="M12 21c3 0 4-1.2 4-3v-2h-4v-1h5.5c1.9 0 2.5-1.4 2.5-3.5S19.4 8 17.5 8H16v2c0 1.6-1.3 2.5-3 2.5h-3c-1.4 0-2.5 1-2.5 2.5v3c0 1.8 1.2 3 4.5 3z" />
          </TechIcon>
        ),
      },
      {
        name: "Java",
        icon: (
          <TechIcon>
            <path d="M6 12h9v4a4 4 0 01-4 4H9a4 4 0 01-3-4v-4z" />
            <path d="M15 13h1.5a2 2 0 010 4H15" />
            <path d="M9 4c.8 1.2-.8 2 0 3.2M12.5 3.5c.8 1.2-.8 2 0 3.2" />
          </TechIcon>
        ),
      },
    ],
  },
  {
    title: "Tools",
    subtitle: "Workflow & Versioning",
    description:
      "Daily development tools for version control, collaboration, and code editing.",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    skills: [
      {
        name: "Git",
        icon: (
          <TechIcon>
            <circle cx="7" cy="6" r="2" />
            <circle cx="7" cy="18" r="2" />
            <circle cx="17" cy="9" r="2" />
            <path d="M7 8v8M7 14c0-2.5 10-1.5 10-3" />
          </TechIcon>
        ),
      },
      {
        name: "GitHub",
        icon: (
          <svg
            className="h-3.5 w-3.5 shrink-0 text-sky-400/90 transition-colors duration-200 group-hover/skill:text-sky-300"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              clipRule="evenodd"
            />
          </svg>
        ),
      },
      {
        name: "VS Code",
        icon: (
          <TechIcon>
            <path d="M16.5 3.5L20 5.2v13.6l-3.5 1.7L6.5 11l10-7.5z" />
            <path d="M4 8.5l2.5 2.5L4 13.5" />
          </TechIcon>
        ),
      },
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-zinc-800/60 py-20 md:py-28"
    >
      <Container className="space-y-12">
        {/* Section Header */}
        <div className="space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
            Technical Skills
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Skills &amp; Technologies
          </h2>
          <p className="max-w-2xl text-base text-zinc-400 sm:text-lg">
            Core technologies and developer tools across frontend, backend,
            databases, mobile development, and programming.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.title}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:bg-zinc-900/60 hover:shadow-xl hover:shadow-sky-500/5"
            >
              {/* Subtle top highlight on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="space-y-4">
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/80 text-sky-400 transition-all duration-300 group-hover:scale-105 group-hover:border-sky-400/30 group-hover:bg-sky-400/10 group-hover:text-sky-300">
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-bold tracking-tight text-zinc-100 transition-colors group-hover:text-white sm:text-lg">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[11px] text-sky-400/90">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-zinc-800 bg-zinc-950/70 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                    {category.skills.length}
                  </span>
                </div>

                {/* Category Description */}
                <p className="text-xs leading-relaxed text-zinc-400">
                  {category.description}
                </p>
              </div>

              {/* Skill Badges */}
              <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-4">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="group/skill inline-flex items-center gap-1.5 rounded-lg border border-zinc-800/90 bg-zinc-950/70 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-white"
                  >
                    {skill.icon}
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
