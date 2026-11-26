"use client";

import { GraduationCap, History } from "lucide-react";
import {
  defaultPortfolioSettings,
  EducationItem,
  PortfolioSettings,
} from "@/types/portfolio";
import styles from "@/components/PortfolioDesign.module.css";

type EducationProps = {
  id: string;
  data?: EducationItem[];
  variant?: PortfolioSettings["sectionStyles"]["education"];
};

const focusAreas = [
  ["Distributed Systems", "Data Structures & Algo", "OS & Compilers"],
  ["Distinction Honors", "Computer Hardware", "Networking Protocols"],
];

const Education = ({ id, data }: EducationProps) => {
  console.log(data);

  const educationData = [
    ...(data?.length ? data : defaultPortfolioSettings.education),
  ].sort((first, second) => {
    const firstIsCurrent = /bsc|bachelor/i.test(first.degree);
    const secondIsCurrent = /bsc|bachelor/i.test(second.degree);
    return Number(secondIsCurrent) - Number(firstIsCurrent);
  });

  return (
    <section
      id={id}
      className={`${styles.body} relative w-full border-t border-[#343538]/40 bg-[#0d0e11] py-24 text-[#e3e2e6]`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <div className="mb-16 flex flex-col items-start gap-2">
          <div className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#c8f252]" />
            <span
              className={`${styles.mono} text-xs font-semibold uppercase tracking-[0.08em] text-[#c8f252]`}
            >
              Academic Background
            </span>
          </div>
          <h2
            className={`${styles.display} text-4xl font-bold tracking-[-0.025em] text-white md:text-5xl`}
          >
            My Education
          </h2>
          <p className="mt-1 max-w-2xl text-[15px] leading-[1.625rem] text-[#c5c9b0]">
            Formal engineering foundations that inform my systems thinking and
            architectural approach.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {educationData.map((education, index) => {
            const isCurrent = /bsc|bachelor/i.test(education.degree);
            const Icon = isCurrent ? GraduationCap : History;
            const tags = focusAreas[isCurrent ? 0 : 1];
            const duration = education.duration
              .replace(/\s*:\s*Completed/i, "")
              .replace(/\s*-\s*/g, " – ");

            return (
              <article
                key={`${education.degree}-${index}`}
                className="flex flex-col justify-between rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 p-6 backdrop-blur-xl transition-colors hover:border-[#c8f252]/40 md:p-10"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#343538] bg-[#292a2d] text-[#c8f252]">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </div>
                    <span
                      className={`${styles.mono} rounded-full border px-3 py-1 text-xs ${
                        isCurrent
                          ? "border-[#c8f252]/30 bg-[#c8f252]/10 font-semibold text-[#c8f252]"
                          : "border-[#343538] bg-[#292a2d] text-[#e3e2e6]"
                      }`}
                    >
                      {isCurrent ? "Currently Studying" : duration}
                    </span>
                  </div>
                  <h3
                    className={`${styles.display} mb-1 text-2xl font-bold leading-tight text-white`}
                  >
                    {education.degree}
                  </h3>
                  <p className="mb-4 text-sm font-semibold text-[#c8f252]">
                    {education.institute}
                  </p>
                  <p className="mb-6 text-[13px] leading-[1.375rem] text-[#c5c9b0]">
                    {education.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-[#343538]/50 pt-4">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className={`${styles.mono} rounded-md bg-[#292a2d] px-2.5 py-1 text-xs text-[#e3e2e6]`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
