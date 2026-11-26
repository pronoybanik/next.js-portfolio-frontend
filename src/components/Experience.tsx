"use client";

import { useState } from "react";
import { Check, MapPin } from "lucide-react";
import {
  defaultPortfolioSettings,
  ExperienceItem,
  PortfolioSettings,
} from "@/types/portfolio";
import PortfolioSectionHeading from "@/components/PortfolioSectionHeading";
import styles from "@/components/PortfolioDesign.module.css";

const Experience = ({
  id,
  data,
}: {
  id: string;
  data?: ExperienceItem[];
  variant?: PortfolioSettings["sectionStyles"]["experience"];
}) => {
  const experience = (data?.length ? data : defaultPortfolioSettings.experience)
    .map((item, index) => ({ item, index }))
    .sort((first, second) => {
      const firstOrder = Number.isFinite(first.item.order)
        ? first.item.order!
        : first.index;
      const secondOrder = Number.isFinite(second.item.order)
        ? second.item.order!
        : second.index;
      return firstOrder - secondOrder;
    })
    .map(({ item }) => item);

  return (
    <section
      id={id}
      className={`${styles.body} relative w-full border-t border-[#343538]/40 bg-[#0d0e11] py-24 text-[#e3e2e6]`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <PortfolioSectionHeading
          badge="Career Timeline"
          title="Work Experience"
          description="My professional path and the teams I’ve grown with."
        />

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute bottom-4 left-2 top-4 w-px bg-[#343538] md:left-4" />
          <div className="space-y-5">
            {experience.map((item) => (
              <ExperienceCard
                key={`${item.company}-${item.title}`}
                item={item}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

function ExperienceCard({
  item,
}: {
  item: ExperienceItem;
}) {
  const [expanded, setExpanded] = useState(false);
  const responsibilities = expanded
    ? item.responsibilities
    : item.responsibilities.slice(0, 3);
  const [summary, ...details] = responsibilities;

  return (
    <article className="relative pl-8 md:pl-12">
      <span className="absolute left-0 top-5 z-10 h-4 w-4 rounded-full border-4 border-[#0d0e11] bg-[#c8f252]" />
      <div className="rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 p-6 backdrop-blur-xl transition-colors hover:border-[#c8f252]/40 md:p-8">
        <div className="mb-3 flex flex-col justify-between gap-2 md:flex-row md:items-center">
          <div>
            <h3 className={`${styles.display} text-xl font-bold text-white`}>
              {item.title}
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#c8f252]">
              <span>{item.company}</span>
              <span className="text-[#c5c9b0]">
                &bull; {item.type || item.location}
              </span>
              {item.location && item.location !== item.type && (
                <span className="inline-flex items-center gap-1 text-[#c5c9b0]">
                  <MapPin className="h-3 w-3" />
                  {item.location}
                </span>
              )}
            </div>
          </div>
          <span className={`${styles.mono} self-start rounded-full border border-[#343538] bg-[#292a2d] px-3.5 py-1 text-xs text-[#e3e2e6] md:self-auto`}>
            {item.duration}
          </span>
        </div>

        <p className="mb-4 text-[15px] leading-[1.625rem] text-[#c5c9b0]">
          {summary}
        </p>
        <ul className="mb-5 space-y-2 text-sm text-[#e3e2e6]">
          {details.map((responsibility, responsibilityIndex) => (
            <li
              key={`${item.title}-${responsibilityIndex}`}
              className="flex items-start gap-2.5"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c8f252]" />
              <span>{responsibility}</span>
            </li>
          ))}
        </ul>

        {item.responsibilities.length > 3 && (
          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            className={`${styles.mono} mb-4 text-xs text-[#c5c9b0] transition-colors hover:text-[#c8f252]`}
          >
            {expanded ? "Show less" : "Show all responsibilities"}
          </button>
        )}

        <div className={`${styles.mono} flex flex-wrap gap-2 border-t border-[#343538]/40 pt-4`}>
          {item.skills.map((skill, skillIndex) => (
            <span
              key={`${item.title}-${skill}-${skillIndex}`}
              className="rounded-md bg-[#292a2d] px-2.5 py-1 text-xs text-[#e3e2e6]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default Experience;
