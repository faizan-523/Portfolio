import { Container } from "@/components/layout/Container";

interface ServiceItem {
  number: string;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  icon: (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;
}

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Full Stack Web Development",
    badge: "Web Apps",
    description:
      "End-to-end web applications combining responsive, accessible interfaces with structured server-side logic and clean architecture.",
    highlights: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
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
    number: "02",
    title: "Mobile App Development (Flutter)",
    badge: "iOS & Android",
    description:
      "Cross-platform mobile applications built with Flutter, delivering clean UI layouts, smooth navigation, and seamless backend integration.",
    highlights: ["Flutter", "Dart", "Cross-Platform", "Mobile UI"],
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
    number: "03",
    title: "Backend & REST API Development",
    badge: "Server & APIs",
    description:
      "Dependable API architectures with structured routing, secure authentication workflows, role-based access, and request validation.",
    highlights: ["Node.js", "REST APIs", "NextAuth", "Auth & Security"],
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
    number: "04",
    title: "Database Design & Integration",
    badge: "Data Layer",
    description:
      "Well-structured schema modeling, querying, and ORM integration across both relational and document databases for scalable applications.",
    highlights: ["PostgreSQL", "MongoDB", "Prisma", "Mongoose"],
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
];

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-zinc-800/60 py-20 md:py-28"
    >
      <Container className="space-y-12">
        {/* Section Header */}
        <div className="space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
            What I Do
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Services &amp; Capabilities
          </h2>
          <p className="max-w-2xl text-base text-zinc-400 sm:text-lg">
            Practical development services across full-stack web applications,
            Flutter mobile apps, backend APIs, and database systems.
          </p>
        </div>

        {/* 2x2 Responsive Services Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:bg-zinc-900/60 hover:shadow-xl hover:shadow-sky-500/5 sm:p-7"
              >
                {/* Hover top accent line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Ambient corner glow on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-sky-500/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative space-y-5">
                  {/* Top Row: Icon + Number & Badge */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/80 text-sky-400 transition-all duration-300 group-hover:scale-105 group-hover:border-sky-400/30 group-hover:bg-sky-400/10 group-hover:text-sky-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                        {service.badge}
                      </span>
                      <span className="font-mono text-xs font-semibold text-zinc-500 transition-colors group-hover:text-zinc-400">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold tracking-tight text-zinc-100 transition-colors group-hover:text-white sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Technology Highlights */}
                <div className="relative mt-6 flex flex-wrap gap-1.5 border-t border-zinc-800/80 pt-4">
                  {service.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors group-hover:border-zinc-700/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
