import { Code2, Database, Wrench } from "lucide-react";
import {
  defaultPortfolioSettings,
  PortfolioSettings,
  SkillCategory,
} from "@/types/portfolio";
import PortfolioSectionHeading from "@/components/PortfolioSectionHeading";
import styles from "@/components/PortfolioDesign.module.css";

const categoryDetails = (category: SkillCategory) => {
  const normalized = category.category.toLowerCase();

  if (normalized.includes("front")) {
    return {
      title: "Frontend Engineering",
      description: "Client-side execution & state",
      specialty: "Reactive Micro-frontends",
      Icon: Code2,
    };
  }

  if (normalized.includes("back")) {
    return {
      title: "Backend & Databases",
      description: "Server runtimes & data persistence",
      specialty: "ACID Compliance & Caching",
      Icon: Database,
    };
  }

  return {
    title: "Tools & Deployment",
    description: "Cloud, testing & event pipelines",
    specialty: "Reliable Deployments",
    Icon: Wrench,
  };
};

const Skill = ({
  id,
  data,
}: {
  id: string;
  data?: typeof defaultPortfolioSettings.skills;
  softSkills?: string[];
  variant?: PortfolioSettings["sectionStyles"]["skills"];
}) => {
  const categories = data?.length ? data : defaultPortfolioSettings.skills;

  return (
    <section
      id={id}
      className={`${styles.body} relative w-full border-t border-[#343538]/40 bg-[#0d0e11] py-24 text-[#e3e2e6]`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <PortfolioSectionHeading
          badge="Toolbox"
          title="My Skills & Stack"
          description="Production technologies and developer tools I leverage daily to engineer reliable, fault-tolerant digital applications."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {categories.map((category) => {
            const details = categoryDetails(category);
            const Icon = details.Icon;

            return (
              <article
                key={category.category}
                className="flex flex-col justify-between rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 p-6 transition-colors hover:border-[#c8f252]/40 md:p-8"
              >
                <div>
                  <div className="mb-6 flex items-center gap-3 border-b border-[#343538]/50 pb-4">
                    <Icon className="h-6 w-6 text-[#c8f252]" />
                    <div>
                      <h3 className={`${styles.display} text-lg font-bold text-white`}>
                        {details.title}
                      </h3>
                      <span className={`${styles.mono} text-[11px] text-[#c5c9b0]`}>
                        {details.description}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#343538]/60 bg-[#292a2d]/60 p-2.5 transition-colors hover:bg-[#343538]"
                      >
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#c8f252]" />
                        <span className={`${styles.mono} min-w-0 truncate text-xs font-medium text-[#e3e2e6]`}>
                          {skill.name}
                        </span>
                        {/* <span className={`${styles.mono} ml-auto shrink-0 text-[10px] text-[#c5c9b0]`}>
                          {skill.level}
                        </span> */}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`${styles.mono} mt-6 flex items-center justify-between gap-3 border-t border-[#343538]/40 pt-4 text-xs text-[#c5c9b0]`}>
                  <span>Specialty</span>
                  <span className="text-right font-semibold text-[#c8f252]">
                    {details.specialty}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skill;
