"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Code2,
  ExternalLink,
  FolderKanban,
  Github,
  Layers3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { TProject } from "@/app/types/projectType";
import LoadingPage from "@/app/loading";
import styles from "@/components/PortfolioDesign.module.css";

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<TProject | null>(null);
  const [loading, setLoading] = useState(true);
  const previewRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProject = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/project/${id}`,
        );
        const data = await response.json();
        setProject(data?.data || null);
      } catch (error) {
        console.error("Error fetching project details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  useEffect(
    () => () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    },
    [],
  );

  const scrollPreview = () => {
    const container = previewRef.current;
    const image = container?.querySelector("img");
    if (!container || !image) return;

    if (intervalRef.current) clearInterval(intervalRef.current);
    let scrollPosition = 0;
    intervalRef.current = setInterval(() => {
      const maxScroll = image.clientHeight - container.clientHeight;
      if (scrollPosition >= maxScroll) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        return;
      }
      scrollPosition += 5;
      container.scrollTo({ top: scrollPosition });
    }, 15);
  };

  const resetPreview = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    previewRef.current?.scrollTo({ top: 0 });
  };

  if (loading) return <LoadingPage />;

  if (!project) {
    return (
      <main className={`${styles.body} flex min-h-[70vh] items-center justify-center bg-[#0d0e11] px-5 pt-20 text-[#e3e2e6]`}>
        <div className="max-w-lg rounded-2xl border border-[#343538] bg-[#1b1b1f] p-8 text-center sm:p-12">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#c8f252]/10 text-[#c8f252]">
            <FolderKanban aria-hidden="true" size={26} />
          </div>
          <h1 className={`${styles.display} text-2xl font-bold text-white`}>
            Project not found
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#c5c9b0]">
            The project you&apos;re looking for doesn&apos;t exist or is no longer
            available.
          </p>
          <Link
            href="/all-product"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#c8f252] px-5 py-3 text-sm font-semibold text-[#283500] transition hover:brightness-110"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to all projects
          </Link>
        </div>
      </main>
    );
  }

  const summary = project.content?.replace(/\s+/g, " ").trim() || "";
  const heroSummary =
    summary.length > 220
      ? `${summary.slice(0, 220).replace(/\s+\S*$/, "")}…`
      : summary;
  const contentParagraphs =
    project.content
      ?.split(/\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean) || [];
  const sourceLinks: {
    label: string;
    href: string;
    icon: LucideIcon;
    description: string;
  }[] = [];
  if (project.frontEndGitLink) {
    sourceLinks.push({
      label: "Frontend source",
      href: project.frontEndGitLink,
      icon: Code2,
      description: "Explore the client-side implementation and interface.",
    });
  }
  if (project.backEndGitLink) {
    sourceLinks.push({
      label: "Backend source",
      href: project.backEndGitLink,
      icon: Github,
      description: "Explore the server-side implementation and services.",
    });
  }
  const createdDate = new Date(project.createdAt);
  const createdLabel = Number.isNaN(createdDate.getTime())
    ? "Not specified"
    : new Intl.DateTimeFormat("en", {
        month: "short",
        year: "numeric",
      }).format(createdDate);
  const repositoryCount = sourceLinks.length;
  const repositoryLabel =
    repositoryCount === 1 ? "1 repository" : `${repositoryCount} repositories`;

  return (
    <main className={`${styles.body} overflow-hidden bg-[#0d0e11] pt-20 text-[#e3e2e6]`}>
      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[12%] -z-10 h-96 w-96 rounded-full bg-[#c8f252]/[0.07] blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[32rem] -left-40 -z-10 h-80 w-80 rounded-full bg-[#c8f252]/[0.04] blur-[120px]"
        />

        <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 md:px-10 md:pb-24 lg:px-16 lg:pt-14">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <Link
              href="/all-product"
              className={`${styles.mono} group inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#c5c9b0] transition-colors hover:text-[#c8f252]`}
            >
              <ArrowLeft
                size={15}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-1"
              />
              Back to all projects
            </Link>
            <div className={`${styles.mono} flex flex-wrap items-center gap-2 text-xs text-[#8e937d]`}>
              <Link href="/all-product" className="transition-colors hover:text-white">
                Works
              </Link>
              <span aria-hidden="true">/</span>
              <span>{project.category || "Project"}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#c8f252]">{project.title}</span>
            </div>
          </div>

          <div className="max-w-5xl">
            <div className={`${styles.mono} mb-5 inline-flex items-center gap-2.5 rounded-full bg-[#292a2d] px-3.5 py-1.5 text-[11px] uppercase tracking-wider text-[#c8f252]`}>
              <span className="h-2 w-2 rounded-full bg-[#c8f252]" />
              Project case study
            </div>
            <h1 className={`${styles.display} max-w-4xl text-4xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl`}>
              {project.title}
            </h1>
            {heroSummary && (
              <p className="mt-5 max-w-3xl text-base leading-7 text-[#c5c9b0] sm:text-lg sm:leading-8">
                {heroSummary}
              </p>
            )}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 rounded-2xl bg-[#1b1b1f]/90 p-5 sm:grid-cols-3 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-6">
            <div className="flex flex-col gap-1 lg:col-span-3">
              <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#8e937d]`}>
                Category
              </span>
              <span className={`${styles.display} font-semibold text-white`}>
                {project.category || "Independent project"}
              </span>
            </div>
            <div className="flex flex-col gap-1 lg:col-span-2">
              <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#8e937d]`}>
                Started
              </span>
              <span className={`${styles.display} font-semibold text-white`}>
                {createdLabel}
              </span>
            </div>
            <div className="flex flex-col gap-1 lg:col-span-2">
              <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#8e937d]`}>
                Source code
              </span>
              <span className={`${styles.display} font-semibold text-white`}>
                {repositoryCount > 0 ? repositoryLabel : "Not linked"}
              </span>
            </div>
            <div className="col-span-2 flex flex-wrap items-center gap-2 sm:col-span-1 lg:col-span-5 lg:justify-end">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#c8f252] px-4 py-2.5 text-xs font-semibold text-[#283500] shadow-[0_0_20px_rgba(200,242,82,0.2)] transition hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(200,242,82,0.4)]"
                >
                  Visit live site
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
              {sourceLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#292a2d] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#343538]"
                >
                  {label === "Frontend source" ? "Frontend code" : "Backend code"}
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {project.image && (
            <figure className="group mt-8 overflow-hidden rounded-2xl bg-[#1f1f23] p-3 shadow-2xl sm:p-5">
              <div className="mb-3 flex items-center justify-between border-b border-[#343538] px-1 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#44464b]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#44464b]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#44464b]" />
                  <span className={`${styles.mono} ml-2 truncate text-[10px] text-[#8e937d] sm:ml-4 sm:text-xs`}>
                    {project.title}
                  </span>
                </div>
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} in a new tab`}
                    className="text-[#8e937d] transition-colors hover:text-[#c8f252]"
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
              <div
                ref={previewRef}
                onMouseEnter={scrollPreview}
                onMouseLeave={resetPreview}
                className="h-[min(68vw,680px)] min-h-[280px] overflow-y-auto rounded-xl bg-[#0d0e11] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  width={1600}
                  height={1000}
                  priority
                  className="block h-auto w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.005]"
                  sizes="(max-width: 1280px) 100vw, 1152px"
                />
              </div>
            </figure>
          )}
        </section>
      </div>

      <section className="w-full bg-[#1b1b1f] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <span className={`${styles.mono} text-[11px] uppercase tracking-[0.18em] text-[#c8f252]`}>
              [01 // PROJECT OVERVIEW]
            </span>
            <h2 className={`${styles.display} text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl`}>
              A closer look at {project.title}
            </h2>
            {contentParagraphs.length > 0 ? (
              <div className="flex flex-col gap-4 text-sm leading-7 text-[#c5c9b0] sm:text-[15px]">
                {contentParagraphs.map((paragraph, index) => (
                  <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm leading-7 text-[#c5c9b0]">
                More details about this project will be added soon.
              </p>
            )}
          </div>

          <aside className="lg:col-span-5">
            <span className={`${styles.mono} text-[11px] uppercase tracking-[0.18em] text-[#c8f252]`}>
              [PROJECT SNAPSHOT]
            </span>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="flex min-h-36 flex-col gap-3 rounded-xl bg-[#1f1f23] p-5">
                <FolderKanban size={18} className="text-[#c8f252]" aria-hidden="true" />
                <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#8e937d]`}>
                  Category
                </span>
                <span className={`${styles.display} text-xl font-bold text-white`}>
                  {project.category || "Project"}
                </span>
              </div>
              <div className="flex min-h-36 flex-col gap-3 rounded-xl bg-[#1f1f23] p-5">
                <CalendarDays size={18} className="text-[#c8f252]" aria-hidden="true" />
                <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#8e937d]`}>
                  Created
                </span>
                <span className={`${styles.display} text-xl font-bold text-white`}>
                  {createdLabel}
                </span>
              </div>
              <div className="col-span-2 rounded-xl bg-[#1f1f23] p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#c8f252]/10 text-[#c8f252]">
                    <Layers3 size={19} aria-hidden="true" />
                  </div>
                  <div>
                    <span className={`${styles.mono} block text-[10px] uppercase tracking-wider text-[#8e937d]`}>
                      Project resources
                    </span>
                    <span className={`${styles.display} font-semibold text-white`}>
                      {project.liveLink ? "Live preview available" : "Preview link not provided"}
                    </span>
                  </div>
                </div>
                <div className="mt-5 h-px bg-[#343538]" />
                <div className="mt-4 flex items-center justify-between text-xs text-[#c5c9b0]">
                  <span>Source code</span>
                  <span className={`${styles.mono} text-[#c8f252]`}>
                    {repositoryCount > 0 ? repositoryLabel : "Not linked"}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 sm:py-24 lg:px-16">
        <div className="mb-9 max-w-2xl">
          <span className={`${styles.mono} text-[11px] uppercase tracking-[0.18em] text-[#c8f252]`}>
            [02 // PROJECT RESOURCES]
          </span>
          <h2 className={`${styles.display} mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl`}>
            Built to be explored
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#c5c9b0]">
            Visit the live experience or explore the available source code.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-52 flex-col justify-between rounded-xl bg-[#1f1f23] p-6 transition-colors hover:bg-[#292a2d]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#343538] text-[#c8f252] transition-transform group-hover:scale-105">
                <ExternalLink size={20} aria-hidden="true" />
              </div>
              <div>
                <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#8e937d]`}>
                  Live experience
                </span>
                <h3 className={`${styles.display} mt-1 text-xl font-bold text-white`}>
                  Visit the project
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#c5c9b0]">
                  Open the live project in a new tab.
                </p>
              </div>
            </a>
          )}
          {sourceLinks.map(({ label, href, icon: Icon, description }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-52 flex-col justify-between rounded-xl bg-[#1f1f23] p-6 transition-colors hover:bg-[#292a2d]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#343538] text-[#c8f252] transition-transform group-hover:scale-105">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div>
                <span className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#8e937d]`}>
                  Source code
                </span>
                <h3 className={`${styles.display} mt-1 text-xl font-bold text-white`}>
                  {label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#c5c9b0]">
                  {description}
                </p>
              </div>
            </a>
          ))}
          {!project.liveLink && sourceLinks.length === 0 && (
            <div className="rounded-xl border border-dashed border-[#44464b] bg-[#1b1b1f] p-6 text-sm leading-6 text-[#c5c9b0] md:col-span-2 lg:col-span-3">
              No external project links have been added yet.
            </div>
          )}
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-[#343538]/60 bg-[#0d0e11] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
          <div className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-[#1f1f23] p-7 sm:p-10 md:flex-row">
            <div className="max-w-xl text-center md:text-left">
              <span className={`${styles.mono} text-[11px] uppercase tracking-[0.18em] text-[#c8f252]`}>
                [LET&apos;S BUILD SOMETHING]
              </span>
              <h2 className={`${styles.display} mt-3 text-2xl font-bold text-white sm:text-3xl`}>
                Have a project in mind?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#c5c9b0]">
                Let&apos;s turn your next idea into a thoughtful digital
                experience.
              </p>
            </div>
            <Link
              href="/#contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#c8f252] px-6 py-3 text-sm font-semibold text-[#283500] shadow-[0_0_20px_rgba(200,242,82,0.2)] transition hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(200,242,82,0.4)]"
            >
              Start a conversation
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              href="/all-product"
              className={`${styles.mono} group inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#c5c9b0] transition-colors hover:text-[#c8f252]`}
            >
              <ArrowLeft
                size={15}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-1"
              />
              View all projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProjectDetails;
