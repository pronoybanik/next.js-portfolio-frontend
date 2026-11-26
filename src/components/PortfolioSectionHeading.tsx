import Link from "next/link";
import styles from "@/components/PortfolioDesign.module.css";

type PortfolioSectionHeadingProps = {
  badge: string;
  title: string;
  description: string;
  link?: {
    href: string;
    label: string;
  };
};

export default function PortfolioSectionHeading({
  badge,
  title,
  description,
  link,
}: PortfolioSectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col items-start gap-2 md:mb-16">
      <div className="inline-flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#c8f252]" />
        <span className={`${styles.mono} text-xs font-semibold uppercase tracking-[0.08em] text-[#c8f252]`}>
          {badge}
        </span>
      </div>
      <div className="flex w-full flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className={`${styles.display} text-4xl font-bold tracking-[-0.025em] text-white md:text-5xl`}>
            {title}
          </h2>
          <p className="mt-1 max-w-2xl text-[15px] leading-[1.625rem] text-[#c5c9b0]">
            {description}
          </p>
        </div>
        {link && (
          <Link
            href={link.href}
            className={`${styles.mono} inline-flex items-center gap-2 self-start py-2 text-xs uppercase tracking-wider text-[#e3e2e6] transition-colors hover:text-[#c8f252] md:self-auto`}
          >
            {link.label}
            <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </div>
  );
}
