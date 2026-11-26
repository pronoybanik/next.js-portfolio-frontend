"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Copy,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import PortfolioSectionHeading from "@/components/PortfolioSectionHeading";
import styles from "@/components/PortfolioDesign.module.css";

const emailAddress = "pronoybanik82@gmail.com";
const phoneNumber = "01609520719";
const whatsappUrl = "https://wa.me/8801609520719";
const projectInterests = [
  "Full-Stack App",
  "Frontend Architecture",
  "API & Backend",
  "Consultation",
];

type FormStatus = {
  message: string;
  type: "success" | "error";
};

const Contact = ({ id }: { id: string }) => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [clock, setClock] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [formStatus, setFormStatus] = useState<FormStatus | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date()),
      );
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    );
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("Copied!");
    } catch (error) {
      console.error("Unable to copy the contact email:", error);
      setCopyStatus("Copy failed");
    }

    window.setTimeout(() => setCopyStatus(""), 2000);
  };

  const submitContactForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const form = event.currentTarget;
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        throw new Error("Contact form is not configured. Please email me directly.");
      }

      const formData = new FormData(form);
      const fullName = String(formData.get("name") ?? "").trim();
      const [firstName = "", ...lastNameParts] = fullName.split(/\s+/);
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName: lastNameParts.join(" "),
          email: formData.get("email"),
          phone: String(formData.get("phone") ?? "").trim(),
          category: selectedInterests.join(", ") || "General inquiry",
          message: formData.get("message"),
        }),
      });

      let result: { success?: boolean; message?: string } = {};
      try {
        const responseBody: unknown = await response.json();
        if (typeof responseBody === "object" && responseBody !== null) {
          if ("success" in responseBody && typeof responseBody.success === "boolean") {
            result.success = responseBody.success;
          }
          if ("message" in responseBody && typeof responseBody.message === "string") {
            result.message = responseBody.message;
          }
        }
      } catch {
        if (response.ok) {
          throw new Error("The contact service returned an invalid response. Please try again.");
        }
      }

      if (!response.ok || !result?.success) {
        throw new Error(
          result.message || "Unable to send your message right now. Please email me directly.",
        );
      }

      form.reset();
      setSelectedInterests([]);
      setFormStatus({
        message: result.message || "Message sent successfully.",
        type: "success",
      });
    } catch (error) {
      console.error("Unable to submit the contact form:", error);
      setFormStatus({
        message:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred. Please try again.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={id}
      className={`${styles.body} relative w-full border-t border-[#343538]/40 bg-[#0d0e11] py-24 text-[#e3e2e6]`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <PortfolioSectionHeading
          badge="Get In Touch"
          title="Let’s Connect"
          description="Have an idea, an exciting project, or an opportunity? Let’s discuss how we can build something meaningful together."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 p-6 transition-colors hover:border-[#c8f252]/40">
              <div className="mb-3 flex items-center justify-between">
                <span className={`${styles.mono} text-xs font-semibold uppercase tracking-wider text-[#c8f252]`}>
                  Direct Email
                </span>
                <Mail className="h-5 w-5 text-[#c5c9b0]" />
              </div>
              <a
                href={`mailto:${emailAddress}`}
                className={`${styles.display} break-all text-xl font-bold text-white transition-colors hover:text-[#c8f252] md:text-2xl`}
              >
                {emailAddress}
              </a>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#343538]/40 pt-3">
                <span className="text-xs text-[#c5c9b0]">
                  Fast response within 24h
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className={`${styles.mono} inline-flex items-center gap-1 rounded border border-[#343538]/60 bg-[#292a2d] px-2 py-1 text-xs text-[#c8f252] hover:underline`}
                >
                  {copyStatus === "Copied!" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copyStatus || "Copy"}
                </button>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 p-5 transition-colors hover:border-[#c8f252]/40"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#343538] bg-[#292a2d] text-[#c8f252]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className={`${styles.mono} text-[10px] uppercase text-[#c5c9b0]`}>
                    WhatsApp
                  </div>
                  <div className={`${styles.display} text-lg font-bold text-white`}>
                    {phoneNumber}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#c5c9b0]" />
            </a>

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  label: "LinkedIn",
                  name: "Pronoy Banik",
                  href: "https://www.linkedin.com/in/pronoy-banik-1b5a3125a/",
                },
                {
                  label: "GitHub",
                  name: "pronoybanik",
                  href: "https://github.com/pronoybanik",
                },
              ].map((profile) => (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#343538]/60 bg-[#1f1f23]/60 p-4 transition-colors hover:border-[#c8f252]/40"
                >
                  <span className="mb-2 flex items-center justify-between">
                    <span className={`${styles.mono} text-[10px] uppercase text-[#c5c9b0]`}>
                      {profile.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#c5c9b0] transition-colors group-hover:text-[#c8f252]" />
                  </span>
                  <span className={`${styles.display} text-sm font-bold text-white transition-colors group-hover:text-[#c8f252]`}>
                    {profile.name}
                  </span>
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 p-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#343538] bg-[#292a2d] text-[#c8f252]">
                  <Clock3 className="h-5 w-5" />
                </div>
                <div>
                  <div className={`${styles.display} text-sm font-bold text-white`}>
                    Dhaka, Bangladesh
                  </div>
                  <div className={`${styles.mono} text-xs text-[#c5c9b0]`}>
                    Timezone: UTC+6
                  </div>
                </div>
              </div>
              <span className={`${styles.mono} rounded-lg border border-[#343538] bg-[#292a2d] px-3 py-1.5 text-sm font-semibold text-[#c8f252]`}>
                {clock || "Loading..."}
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-[#343538]/60 bg-[#1f1f23]/60 p-6 backdrop-blur-xl md:p-8 lg:col-span-7">
            <div className="mb-6">
              <h3 className={`${styles.display} mb-1 text-2xl font-bold text-white`}>
                Start a Conversation
              </h3>
              <p className="text-[13px] leading-[1.375rem] text-[#c5c9b0]">
                Fill out the form below or send me a direct inquiry.
              </p>
            </div>

            <form className="space-y-4" onSubmit={submitContactForm}>
              <fieldset>
                <legend className={`${styles.mono} mb-2 text-xs uppercase text-[#c5c9b0]`}>
                  Project Interest
                </legend>
                <div className="flex flex-wrap gap-2">
                  {projectInterests.map((interest) => {
                    const selected = selectedInterests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleInterest(interest)}
                        className={`${styles.mono} rounded-full border px-3.5 py-1.5 text-xs transition-all ${
                          selected
                            ? "border-[#c8f252] bg-[#c8f252]/10 text-[#c8f252]"
                            : "border-[#343538] bg-[#292a2d] text-[#e3e2e6] hover:border-[#c8f252]/50"
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className={`${styles.mono} block text-xs uppercase text-[#c5c9b0]`}>
                  Your Name
                  <input
                    name="name"
                    placeholder="e.g. Alex Henderson"
                    required
                    className={`${styles.body} mt-1.5 w-full rounded-xl border border-[#343538] bg-[#0d0e11]/80 px-4 py-3 text-sm normal-case text-[#e3e2e6] placeholder:text-[#c5c9b0]/40 focus:border-[#c8f252] focus:outline-none focus:ring-1 focus:ring-[#c8f252]`}
                  />
                </label>
                <label className={`${styles.mono} block text-xs uppercase text-[#c5c9b0]`}>
                  Email Address
                  <input
                    name="email"
                    type="email"
                    placeholder="alex@company.com"
                    required
                    className={`${styles.body} mt-1.5 w-full rounded-xl border border-[#343538] bg-[#0d0e11]/80 px-4 py-3 text-sm normal-case text-[#e3e2e6] placeholder:text-[#c5c9b0]/40 focus:border-[#c8f252] focus:outline-none focus:ring-1 focus:ring-[#c8f252]`}
                  />
                </label>
                <label className={`${styles.mono} block text-xs uppercase text-[#c5c9b0] md:col-span-2`}>
                  Mobile Number
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+880 1XXX-XXXXXX"
                    required
                    className={`${styles.body} mt-1.5 w-full rounded-xl border border-[#343538] bg-[#0d0e11]/80 px-4 py-3 text-sm normal-case text-[#e3e2e6] placeholder:text-[#c5c9b0]/40 focus:border-[#c8f252] focus:outline-none focus:ring-1 focus:ring-[#c8f252]`}
                  />
                </label>
              </div>

              <label className={`${styles.mono} block text-xs uppercase text-[#c5c9b0]`}>
                Project Details
                <textarea
                  name="message"
                  placeholder="Tell me about the goals, timeline, and scope of your upcoming project..."
                  required
                  rows={4}
                  className={`${styles.body} mt-1.5 w-full resize-none rounded-xl border border-[#343538] bg-[#0d0e11]/80 px-4 py-3 text-sm normal-case text-[#e3e2e6] placeholder:text-[#c5c9b0]/40 focus:border-[#c8f252] focus:outline-none focus:ring-1 focus:ring-[#c8f252]`}
                />
              </label>

              {formStatus && (
                <p
                  role="status"
                  className={`text-sm ${
                    formStatus.type === "success"
                      ? "text-[#c8f252]"
                      : "text-[#ffb4ab]"
                  }`}
                >
                  {formStatus.message}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`${styles.mono} flex w-full items-center justify-center gap-2 rounded-xl bg-[#c8f252] py-4 text-sm font-bold uppercase tracking-wide text-[#546d00] shadow-[0_0_25px_rgba(200,242,82,0.3)] transition-all hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(200,242,82,0.5)] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70`}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {isSubmitting ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#546d00] border-t-transparent" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
