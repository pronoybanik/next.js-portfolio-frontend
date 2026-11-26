"use client";

import Image from "next/image";
import {
  Code2,
  Facebook,
  Github,
  Linkedin,
  MapPin,
  Terminal,
  ArrowRight,
  Download,
} from "lucide-react";
import { defaultPortfolioSettings, PortfolioSettings } from "@/types/portfolio";
import styles from "@/components/PortfolioDesign.module.css";

const portraitUrl =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDjRoNWGEP60UVn_AV9MH-B0zzVA8CWMJYlMmMmLiIdMkPZEE7ZjrFa51cGcBI_KKF_Be0VQtMgmHyNT_DYA1bzschDQ4hLfyz-oWB5IPs0RpWBgFjdhw-CDmZNlgCFpNPX7IYvlm-Ae4iMtl5fRCL-LcNiwNRboF1schTBUbRC6P2f9ASmNusWJA8206IvlM9twe1pDvq6EUn0dCziUOAd7407NWmthI3R9PMFgtex";

const codingStartDate = new Date(2022, 6, 1);

const getCodingExperience = () => {
  const today = new Date();
  let years = today.getFullYear() - codingStartDate.getFullYear();

  if (
    today.getMonth() < codingStartDate.getMonth() ||
    (today.getMonth() === codingStartDate.getMonth() &&
      today.getDate() < codingStartDate.getDate())
  ) {
    years -= 1;
  }

  return Math.max(0, years);
};

const socialIcons = {
  Facebook,
  Github,
  GitHub: Github,
  LinkedIn: Linkedin,
} as const;

const Header = ({
  id,
  settings,
}: {
  id: string;
  settings?: PortfolioSettings;
}) => {
  const header = (settings ?? defaultPortfolioSettings).header;
  const imageUrl = header.imageUrl.trim() || portraitUrl;
  const codingExperience = getCodingExperience();

  return (
    <section
      id={id}
      className={`${styles.body} relative w-full overflow-hidden bg-[#0d0e11] pb-24 pt-20 text-[#e3e2e6] lg:pb-36`}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[450px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8f252]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -top-32 right-10 -z-10 h-96 w-96 rounded-full bg-[#c8f252]/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-10 pt-8 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#343538]/80 bg-[#292a2d]/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8f252] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c8f252]" />
                </span>
                <span className={`${styles.mono} text-xs font-semibold uppercase tracking-[0.08em] text-white`}>
                  Hello, I&apos;m {header.name}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#c8f252]/25 bg-[#c8f252]/10 px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c8f252]" />
                <span className={`${styles.mono} text-xs font-semibold uppercase tracking-wider text-[#c8f252]`}>
                  Available for Opportunities
                </span>
              </div>
            </div>

            <h1 className={`${styles.display} mt-2 text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-white md:text-[3.5rem] md:leading-[1.07] lg:text-[4.75rem] lg:leading-[1.04]`}>
              Building Digital
              <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-white via-white to-[#c8f252] bg-clip-text text-transparent">
                Experiences
              </span>{" "}
              That
              <br className="hidden sm:inline" />
              Make an{" "}
              <span className="relative inline-block text-[#c8f252]">
                Impact.
                <span className="absolute bottom-1 left-0 h-1 w-full rounded-full bg-[#c8f252]/30" />
              </span>
            </h1>

            <p className="mt-1 max-w-2xl text-lg leading-relaxed text-[#c5c9b0]">
              I&apos;m a Full-Stack Developer specializing in building modern,
              scalable, and user-focused web applications. I turn complex ideas
              into elegant, resilient digital products crafted with precision.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className={`${styles.mono} flex items-center gap-2 rounded-lg border border-[#343538]/60 bg-[#1b1b1f] px-3 py-1 text-xs text-[#e3e2e6]`}>
                <MapPin className="h-4 w-4 text-[#c8f252]" />
                Dhaka, Bangladesh (UTC+6)
              </div>
              <div className={`${styles.mono} flex items-center gap-2 rounded-lg border border-[#343538]/60 bg-[#1b1b1f] px-3 py-1 text-xs text-[#e3e2e6]`}>
                <Terminal className="h-4 w-4 text-[#c8f252]" />
                Full-Stack Architecture
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#projects"
                className={`${styles.mono} group inline-flex items-center gap-2 rounded-full bg-[#c8f252] px-7 py-3.5 text-sm font-bold text-[#546d00] shadow-[0_0_30px_rgba(200,242,82,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(200,242,82,0.5)] active:scale-[0.98]`}
              >
                Explore My Work
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              {/* <a
                href="#contact"
                className={`${styles.mono} inline-flex items-center gap-2 rounded-full border border-[#343538] bg-[#292a2d]/80 px-6 py-3.5 text-sm text-white transition-all duration-200 hover:border-[#c8f252]/40 hover:text-[#c8f252]`}
              >
                Let&apos;s Connect
                <MessageCircle className="h-4 w-4" />
              </a> */}
              {header.resumeUrl.trim() && (
                <a
                  href={header.resumeUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.mono} inline-flex items-center gap-2 rounded-full border border-[#343538] bg-[#292a2d]/80 px-6 py-3.5 text-sm text-white transition-all duration-200 hover:border-[#c8f252]/40 hover:text-[#c8f252]`}
                >
                  Download Resume
                  <Download className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="flex items-center gap-3 pt-4">
              <span className={`${styles.mono} mr-1 text-xs uppercase tracking-[0.08em] text-[#c5c9b0]`}>
                Find Me:
              </span>
              {header.socialLinks.map((link) => {
                const Icon =
                  socialIcons[link.label as keyof typeof socialIcons] ??
                  Code2;
                return (
                  <a
                    key={`${link.label}-${link.url}`}
                    aria-label={`${link.label} Profile`}
                    href={link.url}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#343538] bg-[#292a2d] text-[#e3e2e6] transition-all hover:scale-105 hover:border-[#c8f252]/40 hover:text-[#c8f252]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
              <a
                aria-label="Interactive Terminal Bio"
                href="#home"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#343538] bg-[#292a2d] text-[#e3e2e6] transition-all hover:scale-105 hover:border-[#c8f252]/40 hover:text-[#c8f252]"
              >
                <Code2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative mt-4 flex justify-center lg:col-span-5 lg:mt-0 lg:justify-end">
            <div className="relative aspect-square w-full max-w-md rounded-3xl border border-[#343538]/70 bg-[#1f1f23]/60 p-3 shadow-2xl backdrop-blur-xl md:aspect-[4/4.5]">
              <span className={`${styles.mono} absolute left-2 top-2 text-[9px] tracking-tighter text-[#c5c9b0]/40`}>
                SEC-01 // ARCH
              </span>
              <span className={`${styles.mono} absolute bottom-2 right-2 text-[9px] tracking-tighter text-[#c8f252]/60`}>
                PRONOY.SYSTEMS
              </span>
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#1b1b1f]">
                <Image
                  src={imageUrl}
                  alt={header.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full rounded-2xl object-cover grayscale-[20%] transition-all duration-700 hover:scale-105 hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e11]/90 via-transparent to-transparent" />
              </div>
              <div className="absolute -left-4 -top-4 flex items-center gap-3 rounded-2xl border border-[#c8f252]/30 bg-[#292a2d]/95 px-4 py-2.5 shadow-xl backdrop-blur-md md:-left-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c8f252]/15 text-[#c8f252]">
                  <span aria-hidden="true" className="text-lg">✓</span>
                </div>
                <div>
                  <div className={`${styles.display} text-2xl font-bold leading-tight text-white`}>
                    {codingExperience}+ Years
                  </div>
                  <div className={`${styles.mono} text-[10px] uppercase tracking-wider text-[#c5c9b0]`}>
                    Crafting Code
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-3 flex max-w-[210px] flex-col gap-2 rounded-2xl border border-[#343538] bg-[#292a2d]/95 px-4 py-3 shadow-2xl backdrop-blur-md md:-right-6">
                <div className="flex items-center justify-between gap-2">
                  <span className={`${styles.mono} text-[10px] font-semibold uppercase tracking-wider text-[#c8f252]`}>
                    Core Engine
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c8f252]" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["React", "Next.js", "Node.js","MongoDB", "PostgreSQL"].map(
                    (technology) => (
                      <span
                        key={technology}
                        className={`${styles.mono} rounded-md border border-[#343538]/60 bg-[#1f1f23] px-2 py-0.5 text-[10px] text-white`}
                      >
                        {technology}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
