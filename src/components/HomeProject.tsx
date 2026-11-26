"use client";

import Image from "next/image";
import Link from "next/link";
import { TProject } from "@/app/types/projectType";
import PortfolioSectionHeading from "@/components/PortfolioSectionHeading";
import styles from "@/components/PortfolioDesign.module.css";

type HomeProjectProps = {
  projects?: TProject[];
  loadId: string;
  loading?: boolean;
  error?: boolean;
};

const HomeProject = ({
  projects = [],
  loadId,
  loading = false,
  error = false,
}: HomeProjectProps) => {
  const featuredProjects = projects
    .slice()
    .sort((first, second) => {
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
    })
    .slice(0, 3);

  return (
    <section
      id={loadId}
      className={`${styles.body} relative w-full border-t border-[#343538]/40 bg-[#0d0e11] py-24 text-[#e3e2e6]`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <PortfolioSectionHeading
          badge="Portfolio"
          title="My Recent Works"
          description="Some of the projects I’ve designed, developed, and brought to life with precision engineering."
          link={{ href: "/all-product", label: "View All Projects" }}
        />

        {loading ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className={`animate-pulse rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 p-8 ${
                  item === 1
                    ? "lg:col-span-7"
                    : item === 2
                      ? "lg:col-span-5"
                      : "lg:col-span-12"
                }`}
              >
                <div className="h-5 w-1/3 rounded bg-[#343538]" />
                <div className="mt-5 h-8 w-2/3 rounded bg-[#343538]" />
                <div className="mt-4 h-4 w-full rounded bg-[#292a2d]" />
                <div className="mt-2 h-4 w-4/5 rounded bg-[#292a2d]" />
                <div className="mt-8 h-40 rounded-2xl bg-[#292a2d]" />
              </div>
            ))}
          </div>
        ) : error ? (
          <p role="status" className="py-16 text-center text-[#c5c9b0]">
            Projects are temporarily unavailable. Please try again later.
          </p>
        ) : featuredProjects.length ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {featuredProjects.map((project, index) => {
              const categories = project.category
                .split(/[|,]/)
                .map((category) => category.trim())
                .filter(Boolean);
              const columnClass =
                index === 0
                  ? "lg:col-span-7"
                  : index === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-12";
              const isWide = index === 2;

              return (
                <article
                  key={project._id}
                  className={`group overflow-hidden rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 backdrop-blur-xl transition-colors hover:border-[#c8f252]/40 ${columnClass}`}
                >
                  <div
                    className={`grid gap-6 p-6 md:p-8 ${
                      isWide
                        ? "items-center lg:grid-cols-12"
                        : "grid-cols-1"
                    }`}
                  >
                    <div className={isWide ? "lg:col-span-7" : ""}>
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <span className={`${styles.mono} text-xs font-semibold uppercase tracking-wider text-[#c8f252]`}>
                          {String(index + 1).padStart(2, "0")} {"// "}
                          {categories[0] || "Featured Project"}
                        </span>
                        <span className={`${styles.mono} rounded-full bg-[#343538] px-2.5 py-0.5 text-[10px] text-[#e3e2e6]`}>
                          {project.isActive ? "Active" : "Featured"}
                        </span>
                      </div>
                      <h3 className={`${styles.display} mb-2 text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#c8f252]`}>
                        {project.title}
                      </h3>
                      <p className="mb-6 line-clamp-3 text-[15px] leading-[1.625rem] text-[#c5c9b0]">
                        {project.content}
                      </p>
                      <div className="mb-6 flex flex-wrap gap-2">
                        {(categories.length ? categories : ["Full-Stack"]).map(
                          (category) => (
                            <span
                              key={category}
                              className={`${styles.mono} rounded-lg border border-[#343538]/80 bg-[#292a2d] px-3 py-1 text-xs text-[#e3e2e6]`}
                            >
                              {category}
                            </span>
                          ),
                        )}
                      </div>
                    </div>

                    <Link
                      href={`/project/${project._id}`}
                      aria-label={`View ${project.title} project details`}
                      className={`group/image relative block h-56 overflow-hidden rounded-2xl border border-[#343538]/70 bg-[#0d0e11] ${
                        isWide ? "lg:col-span-5 lg:h-full lg:min-h-64" : ""
                      }`}
                    >
                      <Image
                        src={project.image || "/fallback-image.jpg"}
                        alt={project.title}
                        fill
                        sizes={
                          isWide
                            ? "(max-width: 1024px) 100vw, 40vw"
                            : "(max-width: 1024px) 100vw, 50vw"
                        }
                        className="object-cover transition-transform duration-500 group-hover/image:scale-[1.03]"
                      />
                    </Link>
                  </div>

                  <div className={`${styles.mono} flex flex-wrap items-center justify-between gap-3 border-t border-[#343538]/50 bg-[#292a2d]/40 px-6 py-4 md:px-8`}>
                    <span className="text-xs text-[#c5c9b0]">
                      {categories[0] || "Full-Stack Project"}
                    </span>
                    <div className="flex items-center gap-3">
                      {project.frontEndGitLink && (
                        <a
                          href={project.frontEndGitLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-1 text-xs text-[#e3e2e6] transition-colors hover:text-[#c8f252]"
                        >
                          Source Code ↗
                        </a>
                      )}
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg bg-[#c8f252] px-3 py-1.5 text-xs font-bold text-[#546d00] transition-shadow hover:shadow-[0_0_15px_rgba(200,242,82,0.3)]"
                        >
                          Live Demo ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p role="status" className="py-16 text-center text-[#c5c9b0]">
            There are currently no projects to display.
          </p>
        )}
      </div>
    </section>
  );
};

export default HomeProject;
