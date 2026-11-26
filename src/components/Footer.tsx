"use client";

import Link from "next/link";
import styles from "@/components/PortfolioDesign.module.css";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#home" },
  { label: "Selected Works", href: "#projects" },
  { label: "Services & Offerings", href: "#services" },
  { label: "Technical Stack", href: "#skills" },
  { label: "Career & Timeline", href: "#experience" },
  { label: "Articles & Insights", href: "#blog" },
  { label: "Direct Contact", href: "#contact" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/pronoybanik" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pronoy-banik-1b5a3125a/",
  },
  { label: "Medium", href: "https://medium.com/@pronoybanik82" },
  { label: "Facebook", href: "https://www.facebook.com/pronoy.banik.7" },
];

const Footer = () => (
  <footer className={`${styles.body} w-full border-t border-[#343538]/60 bg-[#0d0e11] pb-10 pt-24 text-[#e3e2e6]`}>
    <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
      <div className="grid grid-cols-1 gap-10 border-b border-[#343538]/40 pb-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className={`${styles.display} text-xl font-extrabold text-[#c8f252]`}>
              PB
            </span>
            <span className={`${styles.display} text-2xl font-bold text-white`}>
              Pronoy Banik
            </span>
          </div>
          <p className="max-w-sm text-[15px] leading-[1.625rem] text-[#c5c9b0]">
            Engineering world-class digital architectures, reactive user
            interfaces, and resilient full-stack systems with relentless
            attention to craft.
          </p>
          <div className={`${styles.mono} flex items-center gap-2 text-xs text-[#c5c9b0]`}>
            <span aria-hidden="true" className="text-[#c8f252]">
              ⌖
            </span>
            Dhaka, Bangladesh (UTC+6)
          </div>
        </div>

        <div className="flex flex-col gap-2 lg:col-span-3">
          <span className={`${styles.mono} mb-1 text-xs uppercase tracking-wider text-[#c8f252]`}>
            Index
          </span>
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] text-[#c5c9b0] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <span className={`${styles.mono} text-xs uppercase tracking-wider text-[#c8f252]`}>
            Direct Inquiries
          </span>
          <a
            href="mailto:pronoybanik82@gmail.com"
            className={`${styles.display} break-all text-2xl font-bold tracking-tight text-white transition-colors hover:text-[#c8f252]`}
          >
            pronoybanik82@gmail.com
          </a>
          <a
            href="https://wa.me/8801609520719"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.display} text-lg font-bold text-white transition-colors hover:text-[#c8f252]`}
          >
            WhatsApp: 01609520719
          </a>
          <div className="flex flex-col gap-2 pt-2">
            <span className={`${styles.mono} text-xs uppercase text-[#c5c9b0]`}>
              Network Profiles
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.mono} rounded-lg border border-[#343538] bg-[#292a2d] px-3 py-1.5 text-xs text-[#e3e2e6] transition-all hover:border-[#c8f252] hover:text-[#c8f252]`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`${styles.body} flex flex-col items-center justify-between gap-4 pt-6 text-[13px] text-[#c5c9b0] md:flex-row`}>
        <p>
          Designed &amp; Developed with passion by Pronoy Banik ©{" "}
          {new Date().getFullYear()}. All rights reserved.
        </p>
        <a
          href="#home"
          className={`${styles.mono} inline-flex items-center gap-1.5 text-xs uppercase transition-colors hover:text-[#c8f252]`}
        >
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
