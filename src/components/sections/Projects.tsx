"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Project, ProjectCategory } from "@/types";
import { PROJECTS } from "@/data/projects";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Web Development",
  "Mobile Development",
  "Data Science",
  "Machine Learning",
];

function MobilePreviewFrame({ project }: { project: Project }) {
  return (
    <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border border-cyan-500/20 bg-gradient-to-br from-zinc-950 via-zinc-900 to-sky-950/30 px-4 py-3">
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(56,189,248,0.14),transparent_55%)]"
      />

      {/* Side platform label */}
      <div className="hidden min-w-0 flex-1 flex-col justify-center pr-3 sm:flex">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          Flutter App
        </span>
        <p className="mt-2 line-clamp-2 text-xs font-semibold text-zinc-200">
          {project.title}
        </p>
        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-400">
          {project.tags.slice(0, 3).join(" • ")}
        </p>
      </div>

      {/* Portrait Device Frame (supports portrait screenshots or clean preview) */}
      <div className="relative z-10 h-full aspect-[9/19] shrink-0 overflow-hidden rounded-[1.15rem] border border-zinc-700/90 bg-zinc-950 p-1.5 shadow-xl shadow-black/70 ring-1 ring-sky-400/20 transition-transform duration-300 group-hover:scale-[1.03]">
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[0.85rem] border border-zinc-800 bg-zinc-900/95">
          {/* Device speaker notch */}
          <div className="mx-auto mt-1.5 h-1 w-7 shrink-0 rounded-full bg-zinc-700/80" />

          {project.imageUrl ? (
            <div className="relative mt-1.5 flex-1 w-full overflow-hidden">
              <Image
                src={project.imageUrl}
                alt={`${project.title} mobile screenshot`}
                fill
                sizes="(max-width: 768px) 140px, 160px"
                className="object-cover object-top"
                priority={project.featured}
              />
            </div>
          ) : (
            <div className="flex flex-1 flex-col justify-between p-2.5 text-left">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="h-1.5 w-6 rounded-full bg-sky-400/70" />
                  <svg
                    className="h-3 w-3 text-sky-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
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
                <p className="line-clamp-2 text-[9px] font-semibold leading-tight text-zinc-100">
                  {project.title}
                </p>
              </div>

              <div className="space-y-1">
                <div className="h-1.5 w-full rounded-full bg-zinc-800">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300" />
                </div>
                <div className="flex items-center justify-between text-[8px] font-mono text-zinc-400">
                  <span>iOS</span>
                  <span>•</span>
                  <span>Android</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectPlaceholderImage({
  category,
  title,
}: {
  category: Project["category"];
  title: string;
}) {
  return (
    <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-4 text-center">
      {/* Ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px bg-gradient-to-r from-sky-500/20 to-indigo-500/20 opacity-20 blur-xl"
      />

      {/* Category badge */}
      <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
        {category}
      </span>
      <p className="mt-1 line-clamp-1 text-sm font-semibold text-zinc-300">
        {title}
      </p>

      {/* Stylized vector icon placeholder */}
      <div className="mt-3 flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900/80 text-zinc-400">
        {category === "Web Development" && (
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        )}
        {category === "Data Science" && (
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        )}
        {category === "Machine Learning" && (
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-zinc-800/60 py-20 md:py-28"
    >
      <Container className="space-y-12">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Featured Work
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Projects &amp; Case Studies
            </h2>
            <p className="max-w-2xl text-base text-zinc-400 sm:text-lg">
              Explore selected projects spanning full-stack web applications and
              cross-platform Flutter mobile apps.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? "bg-zinc-100 text-zinc-900"
                      : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-10 text-center">
            <p className="text-sm font-medium text-zinc-300">
              No projects listed under {activeCategory} yet.
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Select another category or view All projects above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const isMobile =
                project.category === "Mobile Development" ||
                project.imageOrientation === "portrait";

              return (
                <article
                  key={project.id}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 ${
                    isMobile
                      ? "border-cyan-500/30 bg-gradient-to-b from-zinc-900/70 via-zinc-900/50 to-sky-950/20 shadow-lg shadow-cyan-500/5 ring-1 ring-cyan-500/15 hover:border-cyan-400/50"
                      : project.featured
                      ? "border-sky-500/40 bg-zinc-900/60 shadow-lg shadow-sky-500/5 ring-1 ring-sky-500/20 hover:border-sky-400/60"
                      : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
                  }`}
                >
                  {/* Featured or Mobile Project accent bar */}
                  {(project.featured || isMobile) && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-px left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent to-transparent opacity-80 ${
                        isMobile ? "via-cyan-400" : "via-sky-400"
                      }`}
                    />
                  )}

                  <div className="space-y-5">
                    {/* Project Visual Preview */}
                    {isMobile ? (
                      <MobilePreviewFrame project={project} />
                    ) : project.imageUrl ? (
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
                        <Image
                          src={project.imageUrl}
                          alt={`${project.title} cover`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          priority={project.featured}
                        />
                      </div>
                    ) : (
                      <ProjectPlaceholderImage
                        category={project.category}
                        title={project.title}
                      />
                    )}

                    {/* Category & Badges Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider ${
                          isMobile ? "text-cyan-300" : "text-sky-400"
                        }`}
                      >
                        {isMobile && (
                          <svg
                            className="h-3.5 w-3.5 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.75}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
                            />
                          </svg>
                        )}
                        {project.category}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {isMobile && (
                          <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-300">
                            Mobile App
                          </span>
                        )}
                        {project.featured && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 text-xs font-semibold text-sky-300 shadow-sm shadow-sky-500/10">
                            <svg
                              className="h-3 w-3 text-sky-400"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              aria-hidden="true"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            Featured
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Project Title & Description */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold tracking-tight text-zinc-100 group-hover:text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>
                    </div>

                    {/* Key Highlights */}
                    {project.keyFeatures && project.keyFeatures.length > 0 && (
                      <div className="space-y-2 border-t border-zinc-800/80 pt-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          Key Highlights
                        </p>
                        <ul className="space-y-1.5 text-xs text-zinc-400">
                          {project.keyFeatures.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span
                                className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                                  isMobile ? "bg-cyan-400/80" : "bg-sky-400/80"
                                }`}
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="space-y-2 border-t border-zinc-800/80 pt-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 text-xs font-medium text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex items-center gap-3 border-t border-zinc-800/80 pt-5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <svg
                        className="h-3.5 w-3.5"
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
                      <span>View on GitHub</span>
                    </a>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 text-xs font-medium text-sky-300 transition-colors hover:border-sky-400 hover:bg-sky-500/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <svg
                          className="h-3.5 w-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                          />
                        </svg>
                        <span>Live Demo</span>
                      </a>
                    ) : project.id === "chronicle-blog" ? (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex h-9 flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-zinc-800/60 bg-zinc-900/30 px-2.5 text-xs font-medium text-zinc-400 opacity-60"
                      >
                        <svg
                          className="h-3.5 w-3.5 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                          />
                        </svg>
                        <span className="truncate">Live Demo Coming Soon</span>
                      </button>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
