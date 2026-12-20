import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
      {/* Scoped CSS-only ambient animations */}
      <style>{`
        @keyframes hero-glow-drift {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.45;
          }
          50% {
            transform: translate3d(24px, -16px, 0) scale(1.06);
            opacity: 0.65;
          }
        }
        @keyframes hero-float-slow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        .hero-glow-drift {
          animation: hero-glow-drift 12s ease-in-out infinite;
        }
        .hero-float-slow {
          animation: hero-float-slow 6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-glow-drift,
          .hero-float-slow {
            animation: none;
          }
        }
      `}</style>

      {/* Subtle CSS-only grid & ambient sky-blue background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Subtle radial-masked dot/grid backdrop */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 30%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 30%, #000 35%, transparent 100%)",
          }}
        />

        {/* Primary sky-blue ambient orb */}
        <div className="hero-glow-drift absolute -top-28 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl sm:h-[30rem] sm:w-[30rem]" />

        {/* Secondary deep sky/indigo ambient orb */}
        <div className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
      </div>

      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identity, Headline, Value Prop & Actions */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            {/* Top Status & Role Bar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for Opportunities
              </div>

              <span className="inline-flex items-center rounded-full border border-sky-400/20 bg-sky-400/10 px-3.5 py-1 font-mono text-xs font-medium text-sky-300">
                Full Stack &amp; Mobile App Developer
              </span>
            </div>

            {/* Identity & Main Headline */}
            <div className="space-y-4">
              <p className="font-mono text-sm font-medium tracking-wide text-zinc-300 sm:text-base">
                Hi, I&apos;m{" "}
                <span className="font-semibold text-white">Muhammad Faizan</span>
              </p>

              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-100 leading-[1.08] sm:text-5xl xl:text-[3.5rem]">
                Building Digital Experiences for{" "}
                <span className="bg-gradient-to-r from-sky-300 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
                  Web &amp; Mobile.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                I design and develop modern web applications and cross-platform
                mobile apps, turning ideas into functional digital products.
              </p>
            </div>

            {/* Dual-Platform Focus Highlights */}
            <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-zinc-800/90 bg-zinc-900/50 px-4 py-3 backdrop-blur-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-400">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21a9 9 0 100-18 9 9 0 000 18z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-zinc-100">
                    Web Development
                  </p>
                  <p className="truncate text-xs text-zinc-400">
                    Next.js, React, APIs &amp; DBs
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-zinc-800/90 bg-zinc-900/50 px-4 py-3 backdrop-blur-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-400">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-zinc-100">
                    Mobile App Development
                  </p>
                  <p className="truncate text-xs text-zinc-400">
                    Cross-Platform iOS &amp; Android
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons & Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4">
              {/* View Projects */}
              <Link
                href="#projects"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 text-sm font-semibold text-zinc-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>View Projects</span>
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>

              {/* View Resume */}
              <a
                href="/resume/Muhammad_Faizan_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-sky-500/40 hover:bg-zinc-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <svg
                  className="h-4 w-4 text-sky-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>View Resume</span>
              </a>

              {/* Divider */}
              <div
                className="hidden h-6 w-px bg-zinc-800 sm:block"
                aria-hidden="true"
              />

              {/* GitHub */}
              <a
                href="https://github.com/faizan-523"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-4 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <svg
                  className="h-4 w-4"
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
                <span>GitHub</span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/faizan523/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-4 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <svg
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Developer-Focused Dual-Platform Showcase */}
          <div
            aria-hidden="true"
            className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none"
          >
            {/* Ambient halo behind composition */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-sky-500/15 via-cyan-500/5 to-transparent blur-2xl" />

            <div className="relative pb-6 sm:pb-8">
              {/* Primary Window: Full-Stack Web & API Code Workspace */}
              <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-900/80 shadow-2xl shadow-black/60 backdrop-blur-md">
                {/* Top highlight hairline */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />

                {/* Window Header */}
                <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-950/70 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-400/80" />
                    <span className="ml-2 font-mono text-[11px] text-zinc-400">
                      product.architecture.ts
                    </span>
                  </div>
                  <span className="rounded-md border border-sky-400/20 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                    Web + API
                  </span>
                </div>

                {/* Code Preview */}
                <div className="space-y-4 p-5 font-mono text-xs leading-6 sm:p-6">
                  <div className="space-y-1 text-zinc-400">
                    <p>
                      <span className="text-sky-400">export const</span>{" "}
                      <span className="text-zinc-100">stack</span>{" "}
                      <span className="text-zinc-500">=</span> {"{"}
                    </p>
                    <p className="pl-4">
                      <span className="text-cyan-300">web</span>
                      <span className="text-zinc-500">:</span>{" "}
                      <span className="text-zinc-300">[</span>
                      <span className="text-emerald-300">&quot;Next.js&quot;</span>
                      <span className="text-zinc-500">,</span>{" "}
                      <span className="text-emerald-300">&quot;React&quot;</span>
                      <span className="text-zinc-500">,</span>{" "}
                      <span className="text-emerald-300">&quot;TS&quot;</span>
                      <span className="text-zinc-300">],</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-cyan-300">mobile</span>
                      <span className="text-zinc-500">:</span>{" "}
                      <span className="text-zinc-300">[</span>
                      <span className="text-emerald-300">&quot;iOS&quot;</span>
                      <span className="text-zinc-500">,</span>{" "}
                      <span className="text-emerald-300">&quot;Android&quot;</span>
                      <span className="text-zinc-300">],</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-cyan-300">backend</span>
                      <span className="text-zinc-500">:</span>{" "}
                      <span className="text-zinc-300">[</span>
                      <span className="text-emerald-300">&quot;Node.js&quot;</span>
                      <span className="text-zinc-500">,</span>{" "}
                      <span className="text-emerald-300">&quot;SQL&quot;</span>
                      <span className="text-zinc-500">,</span>{" "}
                      <span className="text-emerald-300">&quot;NoSQL&quot;</span>
                      <span className="text-zinc-300">],</span>
                    </p>
                    <p>{"};"}</p>
                  </div>

                  {/* Architecture Status Footer */}
                  <div className="flex flex-wrap items-center gap-2 border-t border-zinc-800/80 pt-4 pr-20 sm:pr-36">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 text-[11px] text-zinc-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      REST &amp; Auth
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 text-[11px] text-zinc-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      Shared Logic
                    </span>
                  </div>
                </div>
              </div>

              {/* Overlapping Secondary Element: Cross-Platform Mobile Device Frame */}
              <div className="hero-float-slow relative z-10 mx-auto -mt-4 w-56 rounded-[1.75rem] border border-zinc-700/80 bg-zinc-950 p-2.5 shadow-2xl shadow-black/80 ring-1 ring-sky-400/20 sm:absolute sm:bottom-0 sm:right-4 sm:mx-0 sm:mt-0 sm:w-52">
                <div className="overflow-hidden rounded-[1.25rem] border border-zinc-800/90 bg-zinc-900/90 p-3.5">
                  {/* Device Notch */}
                  <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-zinc-800" />

                  {/* Mini Mobile App Header */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-400">
                      Mobile App
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                      Live
                    </span>
                  </div>

                  {/* Mini Mobile UI Cards */}
                  <div className="mt-3 space-y-2">
                    <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-zinc-200">
                          Cross-Platform
                        </span>
                        <span className="font-mono text-[10px] text-sky-300">
                          iOS / Android
                        </span>
                      </div>
                      {/* Subtle progress/activity bar */}
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/60 px-2 py-1.5 text-center">
                        <p className="text-[10px] text-zinc-500">Frontend</p>
                        <p className="text-[11px] font-semibold text-zinc-200">
                          Native UI
                        </p>
                      </div>
                      <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/60 px-2 py-1.5 text-center">
                        <p className="text-[10px] text-zinc-500">Sync</p>
                        <p className="text-[11px] font-semibold text-sky-300">
                          Cloud API
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
