import {
  CheckCircle2,
  Code2,
  Database,
  Layers3,
  ShoppingCart,
} from "lucide-react";
import PortfolioSectionHeading from "@/components/PortfolioSectionHeading";
import styles from "@/components/PortfolioDesign.module.css";

const services = [
  {
    title: "Frontend Development",
    description:
      "Building responsive, accessible, and lightning-fast interfaces using React, Next.js, and modern CSS frameworks with pixel perfection.",
    icon: Code2,
    points: [
      "Component-Driven Architecture",
      "Core Web Vitals Optimization",
      "WCAG Accessible Interfaces",
    ],
    technologies: ["React", "Next.js 14", "Tailwind"],
  },
  {
    title: "Backend Development",
    description:
      "Developing secure, scalable backend architectures, RESTful & GraphQL APIs, robust authentication, and database engines.",
    icon: Database,
    points: [
      "REST & GraphQL Endpoints",
      "Relational & NoSQL Schemas",
      "OAuth 2.0 & JWT Hardening",
    ],
    technologies: ["Node.js", "PostgreSQL", "Prisma"],
  },
  {
    title: "Full-Stack Development",
    description:
      "End-to-end engineered web applications, harmonizing slick frontend interactivity with resilient, observable cloud infrastructure.",
    icon: Layers3,
    points: [
      "Unified Type Safety",
      "Server-Side & Edge Execution",
      "Automated CI/CD Pipelines",
    ],
    technologies: ["TypeScript", "Docker", "Vercel"],
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Designing custom digital storefronts with rapid checkout systems, inventory synchronization, and flexible merchant analytics.",
    icon: ShoppingCart,
    points: [
      "Stripe & PayPal Integration",
      "Inventory & Webhook Events",
      "Custom Checkout Flows",
    ],
    technologies: ["Stripe", "Postgres", "Next.js"],
  },
];

const Services = ({ id }: { id: string }) => (
  <section
    id={id}
    className={`${styles.body} relative w-full border-t border-[#343538]/40 bg-[#0d0e11]/50 py-24 text-[#e3e2e6]`}
  >
    <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
      <PortfolioSectionHeading
        badge="Capabilities"
        title="My Services"
        description="Helping businesses and forward-thinking individuals transform ambitious ideas into robust, high-performance digital solutions."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <article
              key={service.title}
              className="group flex flex-col justify-between rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8f252]/40 md:p-8"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#343538] bg-[#292a2d] text-[#c8f252] transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className={`${styles.mono} text-lg font-bold text-[#343538] transition-colors group-hover:text-[#c8f252]/80`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className={`${styles.display} mb-3 text-2xl font-bold leading-tight text-white`}>
                  {service.title}
                </h3>
                <p className="mb-6 text-[13px] leading-[1.375rem] text-[#c5c9b0]">
                  {service.description}
                </p>
                <ul className={`${styles.body} mb-6 space-y-2 text-xs text-[#e3e2e6]`}>
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c8f252]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-1.5 border-t border-[#343538]/50 pt-4">
                {service.technologies.map((technology) => (
                  <span
                    key={technology}
                    className={`${styles.mono} rounded-md bg-[#292a2d] px-2 py-0.5 text-[10px] text-[#c5c9b0]`}
                  >
                    {technology}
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

export default Services;
