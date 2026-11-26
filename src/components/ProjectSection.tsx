"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Search,
} from "lucide-react";
import { TProject } from "@/app/types/projectType";
import { defaultPortfolioSettings } from "@/types/portfolio";
import styles from "@/components/PortfolioDesign.module.css";

type ProjectCategory = "fullstack" | "cloud" | "frontend" | "web3";
type SortOrder = "featured" | "latest" | "title";

const categoryOptions: { id: ProjectCategory; label: string }[] = [
  { id: "fullstack", label: "Full-Stack & Commerce" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "frontend", label: "Frontend & UI" },
  { id: "web3", label: "Mobile & Web3" },
];

const cardSpans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

function classifyProject(project: TProject): ProjectCategory {
  const category = project.category.toLowerCase();

  if (/cloud|devops|infra|distributed|backend/.test(category)) return "cloud";
  if (/frontend|front-end|ui|design|open.?source/.test(category)) {
    return "frontend";
  }
  if (/mobile|web3|fintech|blockchain|crypto/.test(category)) return "web3";
  return "fullstack";
}

function getProjectTags(category: string) {
  return category
    .split(/[|,/]/)
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 4);
}

const ProjectSection = ({ project }: { project: TProject[] }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "all">(
    "all",
  );
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("featured");

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.getElementById("works-search-input")?.focus();
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const categoryCounts = useMemo(
    () =>
      categoryOptions.map((option) => ({
        ...option,
        count: project.filter(
          (item) => classifyProject(item) === option.id,
        ).length,
      })),
    [project],
  );

  const visibleProjects = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const filtered = project.filter((item) => {
      const matchesCategory =
        activeCategory === "all" ||
        classifyProject(item) === activeCategory;
      const searchableText = [
        item.title,
        item.category,
        item.content,
        item.frontEndGitLink,
        item.backEndGitLink,
        item.liveLink,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchableText.includes(normalizedSearch);
    });

    if (sortOrder === "latest") {
      return filtered.sort(
        (first, second) =>
          new Date(second.createdAt).getTime() -
          new Date(first.createdAt).getTime(),
      );
    }

    if (sortOrder === "title") {
      return filtered.sort((first, second) =>
        first.title.localeCompare(second.title),
      );
    }

    return filtered.sort((first, second) => {
      const firstOrder = Number.isFinite(first.displayOrder)
        ? Number(first.displayOrder)
        : Number.MAX_SAFE_INTEGER;
      const secondOrder = Number.isFinite(second.displayOrder)
        ? Number(second.displayOrder)
        : Number.MAX_SAFE_INTEGER;

      if (firstOrder === Number.MAX_SAFE_INTEGER &&
        secondOrder === Number.MAX_SAFE_INTEGER) return 0;
      if (firstOrder === Number.MAX_SAFE_INTEGER) return 1;
      if (secondOrder === Number.MAX_SAFE_INTEGER) return -1;
      return secondOrder - firstOrder;
    });
  }, [activeCategory, project, search, sortOrder]);

  const liveProjectCount = project.filter((item) => item.liveLink).length;
  const repositoryCount = project.filter(
    (item) => item.frontEndGitLink || item.backEndGitLink,
  ).length;
  const liveProjectRatio = project.length
    ? Math.round((liveProjectCount / project.length) * 100)
    : 0;
  const resumeUrl = defaultPortfolioSettings.header.resumeUrl;

  return (
    <main
      className={`${styles.body} min-h-screen bg-[#0d0e11] pt-20 text-[#e3e2e6]`}
    >
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[380px] w-[850px] -translate-x-1/2 bg-gradient-to-b from-[#c8f252]/10 via-[#c8f252]/[0.03] to-transparent blur-[120px]" />
        <div className="pointer-events-none absolute right-[-100px] top-80 -z-10 h-[350px] w-[500px] bg-[#c8f252]/5 blur-[100px]" />

        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 md:px-10 md:pb-16 lg:px-16">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6">
            <div className={`${styles.mono} flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.08em] text-[#c5c9b0]`}>
              <Link href="/" className="transition-colors hover:text-white">
                Portfolio
              </Link>
              <span className="text-[#343538]">/</span>
              <span className="font-semibold text-[#c8f252]">
                Works Catalog
              </span>
              <span className="text-[#343538]">/</span>
              <span>Project Archive</span>
            </div>
            <div className={`${styles.mono} inline-flex items-center gap-2 rounded-full bg-[#1b1b1f] px-3.5 py-1.5 text-[10px] uppercase tracking-wider text-[#c8f252]`}>
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#c8f252]" />
              Archive Synced
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="flex max-w-3xl flex-col gap-2">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#c8f252]/10 px-3 py-1">
                <Code2 className="h-3.5 w-3.5 text-[#c8f252]" />
                <span className={`${styles.mono} text-[10px] font-semibold uppercase tracking-wider text-[#c8f252]`}>
                  Curated Archive & Case Studies
                </span>
              </div>
              <h1 className={`${styles.display} text-4xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-5xl md:text-6xl`}>
                Crafted Works &amp;
                <br />
                <span className="bg-gradient-to-r from-white via-[#e3e2e6] to-[#c5c9b0] bg-clip-text text-transparent">
                  Engineering Artifacts.
                </span>
              </h1>
              <p className="max-w-2xl pt-1 text-[15px] leading-7 text-[#c5c9b0] md:text-lg">
                A curated index of full-stack platforms, open-source utilities,
                cloud systems, and experimental interfaces—built to solve real
                problems with thoughtful engineering.
              </p>
            </div>

            <div className="flex min-w-[280px] flex-col gap-2 rounded-xl bg-[#1b1b1f] p-4 shadow-lg">
              <div className="flex items-center justify-between">
                <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#c5c9b0]`}>
                  Index Telemetry
                </span>
                <span className={`${styles.mono} text-[10px] text-[#c8f252]`}>
                  LIVE
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  { value: project.length, label: "Projects", color: "text-white" },
                  {
                    value: liveProjectCount,
                    label: "Live Demos",
                    color: "text-[#c8f252]",
                  },
                  {
                    value: repositoryCount,
                    label: "Repositories",
                    color: "text-[#c4c6d0]",
                  },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <span className={`${styles.display} text-2xl font-bold ${stat.color}`}>
                      {String(stat.value).padStart(2, "0")}
                    </span>
                    <span className={`${styles.mono} text-[10px] text-[#c5c9b0]`}>
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
              <div
                className="mt-1 h-1 w-full overflow-hidden rounded-full bg-[#343538]"
                aria-label={`${liveProjectRatio}% of projects have a live demo`}
                role="img"
              >
                <div
                  className="h-full rounded-full bg-[#c8f252] transition-[width]"
                  style={{ width: `${liveProjectRatio}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section
        aria-label="Filter and search projects"
        className="mx-auto w-full max-w-7xl px-5 pb-6 md:px-10 lg:px-16"
      >
        <div className="flex flex-col items-stretch justify-between gap-4 rounded-xl bg-[#1b1b1f] p-4 shadow-md lg:flex-row lg:items-center">
          <div
            aria-label="Project categories"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto py-1"
          >
            <button
              type="button"
              aria-pressed={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`${styles.mono} whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                activeCategory === "all"
                  ? "bg-[#c8f252] text-[#546d00] shadow-sm"
                  : "bg-[#292a2d] text-[#c5c9b0] hover:bg-[#343538] hover:text-white"
              }`}
            >
              All ({project.length})
            </button>
            {categoryCounts.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`${styles.mono} whitespace-nowrap rounded-full px-4 py-2 text-xs transition-all ${
                  activeCategory === category.id
                    ? "bg-[#c8f252] font-semibold text-[#546d00] shadow-sm"
                    : "bg-[#292a2d] text-[#c5c9b0] hover:bg-[#343538] hover:text-white"
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <label className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
              <span className="sr-only">Search projects</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c5c9b0]"
              />
              <input
                id="works-search-input"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search stack, client, tag..."
                className={`${styles.body} w-full rounded-lg bg-[#1f1f23] py-2 pl-9 pr-14 text-[13px] text-white placeholder:text-[#c5c9b0]/60 transition-colors focus:bg-[#343538] focus:outline-none focus:ring-1 focus:ring-[#c8f252]/60`}
              />
              <kbd className={`${styles.mono} pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded bg-[#343538] px-1.5 py-0.5 text-[10px] text-[#c5c9b0] sm:inline-block`}>
                Ctrl K
              </kbd>
            </label>

            <label className="sr-only" htmlFor="works-sort-select">
              Sort projects
            </label>
            <select
              id="works-sort-select"
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value as SortOrder)
              }
              className={`${styles.mono} max-w-36 appearance-none rounded-lg bg-[#1f1f23] py-2 pl-3 pr-7 text-xs text-white transition-colors hover:bg-[#343538] focus:outline-none focus:ring-1 focus:ring-[#c8f252]/60`}
            >
              <option value="featured">Sort: Featured</option>
              <option value="latest">Sort: Latest</option>
              <option value="title">Sort: Title</option>
            </select>
          </div>
        </div>
      </section>

      <section
        aria-label="Project archive"
        className="mx-auto w-full max-w-7xl px-5 pb-24 md:px-10 lg:px-16"
      >
        {visibleProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {visibleProjects.map((item, index) => {
              const tags = getProjectTags(item.category);
              const cardSpan =
                cardSpans[index] ?? "lg:col-span-6";
              const repositoryLinks = [
                item.frontEndGitLink && {
                  label: "Frontend source",
                  href: item.frontEndGitLink,
                },
                item.backEndGitLink && {
                  label: "Backend source",
                  href: item.backEndGitLink,
                },
              ].filter(
                (repository): repository is { label: string; href: string } =>
                  Boolean(repository),
              );

              return (
                <article
                  key={item._id}
                  className={`group flex flex-col justify-between rounded-xl bg-[#1b1b1f] p-5 shadow-md transition-all duration-300 hover:bg-[#1f1f23] sm:p-6 ${cardSpan}`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className={`${styles.mono} flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#c8f252]`}>
                        <span>
                          [{String(index + 1).padStart(2, "0")}
                          {" // "}
                          {item.category || "PROJECT"}]
                        </span>
                        <span className="h-1 w-1 rounded-full bg-[#343538]" />
                        <span className="font-normal normal-case tracking-normal text-[#c5c9b0]">
                          {item.liveLink ? "Live Project" : "Project Archive"}
                        </span>
                      </div>
                      {item.isActive && (
                        <span className={`${styles.mono} rounded-full bg-[#c8f252]/10 px-3 py-1 text-[10px] text-[#c8f252]`}>
                          Active
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/project/${item._id}`}
                      aria-label={`View ${item.title} project`}
                      className="relative block h-52 overflow-hidden rounded-lg bg-[#0d0e11] sm:h-60"
                    >
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={`${item.title} project preview`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#292a2d] via-[#1f1f23] to-[#0d0e11]">
                          <Code2 className="h-12 w-12 text-[#c8f252]/50" />
                        </div>
                      )}
                      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-lg bg-[#0d0e11]/80 p-3 backdrop-blur-md">
                        <span className={`${styles.mono} flex min-w-0 items-center gap-2 truncate text-[10px] text-white`}>
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[#c8f252]" />
                          {tags.length ? tags.join(" · ") : "Project Preview"}
                        </span>
                        <span className={`${styles.mono} shrink-0 text-[10px] text-[#c5c9b0]`}>
                          {item.liveLink ? "Live Site" : "Case Study"}
                        </span>
                      </div>
                    </Link>

                    <div className="flex flex-col gap-1.5 pt-1">
                      <h2 className={`${styles.display} flex items-center gap-2 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#c8f252]`}>
                        <Link href={`/project/${item._id}`}>
                          {item.title}
                        </Link>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </h2>
                      <p className="line-clamp-3 text-[13px] leading-[1.5rem] text-[#c5c9b0]">
                        {item.content}
                      </p>
                    </div>

                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className={`${styles.mono} rounded bg-[#1f1f23] px-2.5 py-1 text-[10px] text-[#e3e2e6]`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#343538]/50 pt-4">
                    <Link
                      href={`/project/${item._id}`}
                      className={`${styles.mono} inline-flex items-center gap-1.5 text-xs text-[#c8f252] transition-colors hover:underline`}
                    >
                      Explore Project
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <div className="flex items-center gap-2">
                      {repositoryLinks.map((repository) => (
                        <a
                          key={repository.label}
                          href={repository.href}
                          title={repository.label}
                          aria-label={repository.label}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg bg-[#1f1f23] p-2 text-[#e3e2e6] transition-colors hover:bg-[#343538]"
                        >
                          <Code2 className="h-4 w-4" />
                        </a>
                      ))}
                      {item.liveLink && (
                        <a
                          href={item.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${styles.mono} inline-flex items-center gap-1 rounded-lg bg-[#c8f252] px-3 py-1.5 text-xs font-bold text-[#546d00] transition-shadow hover:shadow-[0_0_15px_rgba(200,242,82,0.3)]`}
                        >
                          Live Site
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-[#343538]/50 bg-[#1b1b1f] px-6 py-16 text-center">
            <h2 className={`${styles.display} text-2xl font-bold text-white`}>
              No matching projects
            </h2>
            <p className="mt-2 text-sm text-[#c5c9b0]">
              Try a different search term or project category.
            </p>
            {(search || activeCategory !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
                className={`${styles.mono} mt-5 rounded-full bg-[#c8f252] px-4 py-2 text-xs font-semibold text-[#546d00]`}
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pb-12 md:px-10 md:pb-16 lg:px-16">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#1b1b1f] via-[#1f1f23] to-[#1b1b1f] p-6 shadow-lg md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#c8f252]/10 blur-[90px]" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <span className={`${styles.mono} inline-flex w-fit items-center gap-2 rounded-full bg-[#343538] px-3 py-1 text-[10px] uppercase tracking-wider text-[#c8f252]`}>
                <Code2 className="h-3.5 w-3.5" />
                Engineering Principles
              </span>
              <h2 className={`${styles.display} text-3xl font-semibold leading-tight tracking-tight text-white`}>
                Built for clarity, reliability, and thoughtful experiences.
              </h2>
              <p className="text-[13px] leading-6 text-[#c5c9b0]">
                Every project begins with its real-world needs, then brings
                maintainable engineering, considered interfaces, and
                performance into one cohesive product.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-1">
                {[
                  { value: project.length, label: "Projects" },
                  { value: liveProjectCount, label: "Live Demos" },
                  {
                    value: categoryCounts.filter((category) => category.count)
                      .length,
                    label: "Project Areas",
                  },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <span className={`${styles.display} text-xl font-bold text-[#c8f252]`}>
                      {String(stat.value).padStart(2, "0")}
                    </span>
                    <span className={`${styles.mono} text-[9px] uppercase tracking-wider text-[#c5c9b0]`}>
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-xl bg-[#0d0e11]/70 p-5 backdrop-blur-md shadow-md md:p-6 lg:col-span-7">
              <div className="flex items-center justify-between">
                <span className={`${styles.mono} text-xs font-semibold uppercase tracking-wider text-white`}>
                  Project Index
                </span>
                <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#c5c9b0]`}>
                  {project.length} entries
                </span>
              </div>
              <div className="space-y-4">
                {categoryCounts
                  .filter((category) => category.count > 0)
                  .map((category) => {
                    const width = project.length
                      ? Math.max(
                          8,
                          Math.round((category.count / project.length) * 100),
                        )
                      : 0;
                    return (
                      <div key={category.id}>
                        <div className="mb-1.5 flex items-center justify-between gap-3">
                          <span className="text-sm text-[#e3e2e6]">
                            {category.label}
                          </span>
                          <span className={`${styles.mono} text-xs text-[#c8f252]`}>
                            {String(category.count).padStart(2, "0")}
                          </span>
                        </div>
                        <div
                          className="h-1.5 overflow-hidden rounded-full bg-[#292a2d]"
                          role="img"
                          aria-label={`${category.label}: ${category.count} projects`}
                        >
                          <div
                            className="h-full rounded-full bg-[#c8f252]"
                            style={{ width: `${width}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pb-24 md:px-10 lg:px-16">
        <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-xl bg-[#1b1b1f] p-6 shadow-lg md:flex-row md:items-center md:gap-8 md:p-10">
          <div className="pointer-events-none absolute -bottom-16 -left-20 h-64 w-64 rounded-full bg-[#c8f252]/10 blur-[80px]" />
          <div className="relative z-10 flex max-w-xl flex-col gap-2">
            <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#c8f252]`}>
              Start a Conversation
            </span>
            <h2 className={`${styles.display} text-2xl font-bold tracking-tight text-white md:text-3xl`}>
              Have an ambitious project in mind?
            </h2>
            <p className="text-[13px] leading-6 text-[#c5c9b0]">
              Get in touch to discuss your goals, explore an idea, or learn more
              about my work.
            </p>
          </div>
          <div className="relative z-10 flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Link
              href="/#contact"
              className={`${styles.mono} inline-flex items-center justify-center gap-2 rounded-full bg-[#c8f252] px-6 py-3.5 text-xs font-bold text-[#546d00] shadow-[0_0_24px_rgba(200,242,82,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(200,242,82,0.5)]`}
            >
              Schedule a Conversation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.mono} inline-flex items-center justify-center gap-2 rounded-full bg-[#292a2d] px-6 py-3.5 text-xs text-white transition-colors hover:bg-[#343538]`}
            >
              View Technical Resume
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProjectSection;
