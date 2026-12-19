import { Container } from "@/components/layout/Container";

interface FocusArea {
  title: string;
  detail: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;
}

const CORE_FOCUS_AREAS: FocusArea[] = [
  {
    title: "Full Stack Web Development",
    detail: "Responsive interfaces paired with structured server-side logic.",
    icon: (props) => (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18"
        />
      </svg>
    ),
  },
  {
    title: "Flutter Mobile App Development",
    detail: "Cross-platform mobile experiences built with clean UI architecture.",
    icon: (props) => (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
        />
      </svg>
    ),
  },
  {
    title: "Backend & API Development",
    detail: "Reliable endpoints, authentication workflows, and data validation.",
    icon: (props) => (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: "Database Management",
    detail: "Schema modeling and querying across relational and NoSQL databases.",
    icon: (props) => (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
        />
      </svg>
    ),
  },
  {
    title: "Practical Real-World Applications",
    detail: "Turning ideas into functional, maintainable software for everyday use.",
    icon: (props) => (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085"
        />
      </svg>
    ),
  },
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-zinc-800/60 py-20 md:py-28"
    >
      <Container className="space-y-12">
        {/* Section Header */}
        <div className="space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
            About Me
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Developer Profile &amp; Focus
          </h2>
          <p className="max-w-2xl text-base text-zinc-400 sm:text-lg">
            Full Stack &amp; Mobile App Developer focused on building reliable,
            user-centered applications for web and mobile platforms.
          </p>
        </div>

        {/* Main Profile Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Developer Profile Narrative + Highlights */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Profile Bio Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-sm transition-all duration-300 hover:border-zinc-700 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent opacity-70"
              />

              {/* Profile Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 font-mono text-sm font-bold text-sky-300 transition-transform duration-300 group-hover:scale-105">
                    MF
                  </div>
                  <div>
                    <h3 className="text-base font-bold tracking-tight text-zinc-100 sm:text-lg">
                      Muhammad Faizan
                    </h3>
                    <p className="font-mono text-xs text-sky-400">
                      Full Stack &amp; Mobile App Developer
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1 font-mono text-xs text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  Web &amp; Mobile
                </span>
              </div>

              {/* Bio Content */}
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                <p>
                  I&apos;m a Computer Science student at the Institute of Space
                  Technology and a Full Stack &amp; Mobile App Developer who
                  enjoys turning ideas into practical, real-world software.
                </p>
                <p>
                  My work spans modern full-stack web applications and
                  cross-platform mobile apps built with Flutter, supported by
                  well-structured backend APIs and dependable database design. I
                  care deeply about clean architecture, responsive interfaces,
                  and writing maintainable code that solves real problems.
                </p>
              </div>

              {/* Core Pillars Strip */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-5">
                {[
                  "Full Stack Web",
                  "Flutter Mobile",
                  "Backend APIs",
                  "Database Design",
                ].map((pillar) => (
                  <span
                    key={pillar}
                    className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-sky-500/40 hover:text-sky-300"
                  >
                    {pillar}
                  </span>
                ))}
              </div>
            </div>

            {/* Two-Column Engineering Approach Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="group rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/30 hover:bg-zinc-900/60">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400 transition-colors group-hover:border-sky-500/30">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                      />
                    </svg>
                  </span>
                  <h3 className="text-sm font-semibold text-zinc-100">
                    End-to-End Architecture
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-zinc-400">
                  Connecting clean frontend interfaces with secure APIs and
                  structured relational or document databases.
                </p>
              </div>

              <div className="group rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/30 hover:bg-zinc-900/60">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400 transition-colors group-hover:border-sky-500/30">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                      />
                    </svg>
                  </span>
                  <h3 className="text-sm font-semibold text-zinc-100">
                    Product-Minded Execution
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-zinc-400">
                  Focused on practical usability, consistent performance, and
                  shipping complete applications across web and mobile.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Education & Core Focus Areas */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Education Card */}
            <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-sm transition-all duration-200 hover:border-zinc-700">
              <div className="flex items-center justify-between gap-2 border-b border-zinc-800/80 pb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-sky-400" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Education
                  </h3>
                </div>
                <span className="inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-2.5 py-0.5 font-mono text-xs font-medium text-sky-300">
                  2024 &ndash; Present
                </span>
              </div>

              <div className="mt-4 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-sky-400 transition-colors group-hover:border-sky-500/30">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5"
                    />
                  </svg>
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <h4 className="text-base font-semibold tracking-tight text-zinc-100">
                    BS in Computer Science
                  </h4>
                  <p className="text-sm font-medium text-zinc-300">
                    Institute of Space Technology
                  </p>
                  <p className="pt-1 text-xs leading-relaxed text-zinc-400">
                    Building a solid foundation in software engineering, data
                    structures, algorithms, and database systems.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Focus Areas Card */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-sm transition-colors hover:border-zinc-700">
              <div className="mb-4 flex items-center gap-2 border-b border-zinc-800/80 pb-4">
                <span className="flex h-2 w-2 rounded-full bg-sky-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Core Focus Areas
                </h3>
              </div>

              <ul className="space-y-2.5">
                {CORE_FOCUS_AREAS.map((area) => {
                  const Icon = area.icon;
                  return (
                    <li
                      key={area.title}
                      className="group flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/30 hover:bg-zinc-900/80"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-sky-400 transition-colors group-hover:border-sky-400/30 group-hover:text-sky-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-zinc-100 transition-colors group-hover:text-white sm:text-sm">
                          {area.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                          {area.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
