"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "@/components/PortfolioDesign.module.css";
import logo from "@/utils/logo.png";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Works" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Skills" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];


export default function NavBar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");
  const selectedByClickRef = useRef(false);
  const unlockSelectionTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sectionIds = navLinks.map(({ href }) => href.slice(1));
    const updateFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (sectionIds.includes(hash)) {
        setActiveSection(hash);
      }
    };

    updateFromHash();
    window.addEventListener("hashchange", updateFromHash);

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);

        if (visibleSections[0]) {
          if (!selectedByClickRef.current) {
            setActiveSection(visibleSections[0].target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("hashchange", updateFromHash);
      observer.disconnect();
      if (unlockSelectionTimeoutRef.current) {
        clearTimeout(unlockSelectionTimeoutRef.current);
      }
    };
  }, [pathname]);

  return (
    <header className={`${styles.body} fixed inset-x-0 top-0 z-50 border-b border-[#343538]/60 bg-[#0d0e11]/80 backdrop-blur-xl`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-10 lg:px-16">
        <div className="flex shrink-0 items-center gap-4">
          <Link href="#home" className="group flex items-center gap-2">
            <Image
              src={logo}
              alt="PB Monogram Logo"
              width={32}
              height={32}
              className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <span className="flex flex-col">
              <span className={`${styles.display} text-lg font-bold tracking-tight text-white`}>
                Pronoy Banik
              </span>
              <span className={`${styles.mono} text-[10px] uppercase tracking-[0.08em] text-[#c5c9b0]`}>
                Full-Stack Architect
              </span>
            </span>
          </Link>
          <div className="hidden items-center gap-2 rounded-full border border-[#c8f252]/30 bg-[#c8f252]/10 px-3 py-1 xl:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#c8f252]" />
            <span className={`${styles.mono} text-[10px] font-semibold uppercase tracking-wider text-[#c8f252]`}>
              Available for work
            </span>
          </div>
        </div>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
          {navLinks.map((item) => {
            const isHome = pathname === "/";
            const isWorksPage = pathname === "/all-product";
            const isActive = isWorksPage
              ? item.label === "Works"
              : isHome && activeSection === item.href.slice(1);
            const href =
              item.label === "Home"
                ? isHome
                  ? item.href
                  : "/"
                : item.label === "Works"
                  ? isHome
                    ? item.href
                    : "/all-product"
                  : isHome
                    ? item.href
                    : `/${item.href}`;

            return (
              <Link
                key={item.label}
                href={href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  if (isHome) {
                    const nextSection = item.href.slice(1);
                    selectedByClickRef.current = true;
                    setActiveSection(nextSection);
                    if (unlockSelectionTimeoutRef.current) {
                      clearTimeout(unlockSelectionTimeoutRef.current);
                    }
                    unlockSelectionTimeoutRef.current = window.setTimeout(() => {
                      selectedByClickRef.current = false;
                    }, 1000);
                  }
                }}
                className={`relative py-1 text-sm transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#c8f252] after:transition-transform ${
                isActive
                  ? "font-semibold text-[#c8f252] after:scale-x-100"
                  : "text-[#c5c9b0] after:scale-x-0 hover:text-white hover:after:scale-x-100"
              }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="#contact"
            className="group inline-flex items-center justify-center rounded-full bg-[#c8f252] px-4 py-2.5 text-sm font-semibold text-[#546d00] shadow-[0_0_20px_rgba(200,242,82,0.25)] transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(200,242,82,0.45)] sm:px-5"
          >
            <span className="flex items-center gap-1.5">
              Let&apos;s Talk
              <span className="text-sm transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </span>
          </Link>
     
        </div>
      </div>
    </header>
  );
}
