import { ArrowRight, ExternalLink } from "lucide-react";
import PortfolioSectionHeading from "@/components/PortfolioSectionHeading";
import styles from "@/components/PortfolioDesign.module.css";

interface MediumBlog {
  title: string;
  description: string;
  url: string;
  category: string;
}

const mediumBlogs: MediumBlog[] = [
  {
    title:
      "The Software Life Cycle: It's Like Raising a Plant, Not Building a Car",
    description:
      "Explore the organic nature of software development and why treating it like growing a plant rather than building a machine leads to better results and sustainable growth.",
    url: "https://medium.com/@pronoybanik82/the-software-life-cycle-its-like-raising-a-plant-not-building-a-car-3fb358bb7e3c",
    category: "Software Development",
  },
  {
    title: "Neural Networks Explained Without the Math",
    description:
      "Demystifying neural networks with intuitive explanations and practical examples, making AI accessible to everyone without complex mathematical formulas.",
    url: "https://medium.com/@pronoybanik82/neural-networks-explained-without-the-math-9bac4dc82ec3",
    category: "Artificial Intelligence",
  },
  {
    title:
      "Data Science Isn't Just About Numbers. It's Your Ticket to Tomorrow.",
    description:
      "Discover how data science is transforming industries and creating opportunities for the future. It's not just about crunching numbers—it's about unlocking possibilities.",
    url: "https://medium.com/@pronoybanik82/data-science-isnt-just-about-numbers-it-s-your-ticket-to-tomorrow-cd93f2073c24",
    category: "Data Science",
  },
];

const coverLabels = ["NEXT.JS", "NEURAL", "DATA"];

const Blog = ({ id }: { id: string }) => (
  <section
    id={id}
    className={`${styles.body} relative w-full border-t border-[#343538]/40 bg-[#0d0e11]/50 py-24 text-[#e3e2e6]`}
  >
    <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
      <PortfolioSectionHeading
        badge="Writing & Insights"
        title="My Blog Posts"
        description="Sharing technical discoveries, architectural post-mortems, and modern web application strategies."
        link={{
          href: "https://medium.com/@pronoybanik82",
          label: "View All Articles",
        }}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mediumBlogs.map((blog, index) => (
          <article
            key={blog.url}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 transition-all duration-300 hover:border-[#c8f252]/40"
          >
            <div>
              <div className="relative flex h-48 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#292a2d] via-[#1f1f23] to-[#0d0e11] p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className={`${styles.mono} rounded-md bg-[#343538]/80 px-2.5 py-1 text-[10px] font-semibold uppercase text-[#c8f252]`}>
                    {blog.category}
                  </span>
                  <span className={`${styles.mono} text-[11px] text-[#c5c9b0]`}>
                    Medium
                  </span>
                </div>
                <span className={`${styles.mono} text-4xl font-black text-[#c8f252]/20`}>
                  {coverLabels[index]}
                </span>
              </div>
              <div className="p-6">
                <h3 className={`${styles.display} mb-3 text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#c8f252]`}>
                  {blog.title}
                </h3>
                <p className="mb-4 line-clamp-3 text-[13px] leading-[1.375rem] text-[#c5c9b0]">
                  {blog.description}
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <a
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.mono} inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#c8f252] hover:underline`}
              >
                Read Article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Blog;
