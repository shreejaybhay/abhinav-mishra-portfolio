"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./Icons";

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const copyTimerRef = useRef(null);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    };
  }, []);

  const handleCopy = (value, field) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({
      name: "",
      email: "",
      subject: "General Inquiry",
      message: "",
    });
    if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    submitTimerRef.current = setTimeout(() => setSubmitted(false), 4000);
  };

  const fieldClass =
    "w-full bg-transparent border-b border-ink/50 py-2.5 text-base sm:text-[15.5px] leading-[1.5] text-ink placeholder:text-ink-muted/80 transition-[border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:border-cobalt focus-visible:shadow-[0_2px_0_0_var(--color-cobalt)]";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full py-20 sm:py-24 lg:py-28"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
          {/* Left Rail: Heading & Direct Contact Details */}
          <div className="lg:col-span-4 min-w-0">
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-cobalt mb-2.5">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="font-sans font-semibold text-[clamp(1.75rem,2.5vw,2.25rem)] leading-[1.15] tracking-[-0.025em] text-ink"
            >
              Get in touch.
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-[1.6] text-ink-muted max-w-[38ch] text-pretty">
              Open to partnerships, maritime and fintech ventures, and digital
              transformation work.
            </p>

            <span role="status" aria-live="polite" className="sr-only">
              {copiedField === "email"
                ? "Email address copied to clipboard"
                : copiedField === "phone"
                  ? "Phone number copied to clipboard"
                  : ""}
            </span>

            <dl className="mt-10 border-t border-ink/12 divide-y divide-ink/12">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <dt className="text-[12.5px] text-ink-muted">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href="mailto:Abhinavm2108@gmail.com"
                      className="text-[15.5px] font-medium text-ink hover:text-cobalt transition-colors break-all focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
                    >
                      Abhinavm2108@gmail.com
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={() => handleCopy("Abhinavm2108@gmail.com", "email")}
                  className="shrink-0 inline-flex items-center justify-center min-h-[32px] px-3 text-[12px] font-medium border border-ink/20 text-ink-muted hover:border-ink/45 hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer"
                >
                  {copiedField === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <dt className="text-[12.5px] text-ink-muted">Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href="tel:+918080535352"
                      className="text-[15.5px] font-medium text-ink hover:text-cobalt transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
                    >
                      +91 80805 35352
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={() => handleCopy("+91 80805 35352", "phone")}
                  className="shrink-0 inline-flex items-center justify-center min-h-[32px] px-3 text-[12px] font-medium border border-ink/20 text-ink-muted hover:border-ink/45 hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer"
                >
                  {copiedField === "phone" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="pt-4">
                <dt className="text-[12.5px] text-ink-muted">Location</dt>
                <dd className="mt-0.5 text-[15.5px] font-medium text-ink">
                  Mumbai, Maharashtra
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Rail: Clean Tonal Inquiry Form */}
          <div className="lg:col-span-7 lg:col-start-6 min-w-0 bg-bone-soft border border-ink/10 p-6 sm:p-9 lg:p-11">
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[13px] font-medium text-ink mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="Rohan Mehta"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[13px] font-medium text-ink mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="name@company.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-[13px] font-medium text-ink mb-1.5"
                >
                  Topic
                </label>
                <div className="relative">
                  <select
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({ ...formState, subject: e.target.value })
                    }
                    className={`${fieldClass} appearance-none pr-8 cursor-pointer`}
                  >
                    <option value="General Inquiry" className="bg-bone text-ink">
                      General Inquiry
                    </option>
                    <option
                      value="Sapphire Infotech Solutions"
                      className="bg-bone text-ink"
                    >
                      Sapphire Infotech Solutions
                    </option>
                    <option
                      value="Hari Om Thalassic"
                      className="bg-bone text-ink"
                    >
                      Hari Om Thalassic
                    </option>
                    <option
                      value="HPAY / Fintech Partnership"
                      className="bg-bone text-ink"
                    >
                      HPAY / Fintech Partnership
                    </option>
                  </select>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[13px] font-medium text-ink mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  placeholder="Share context on your project or partnership"
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="group inline-flex items-center justify-between w-full sm:w-[224px] bg-cobalt hover:bg-cobalt-hover text-white px-6 py-[15px] text-[13.5px] font-medium active:scale-[0.96] transition-[background-color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className="text-[13.5px] font-medium text-cobalt"
                >
                  {submitted ? "Message received. Thank you." : ""}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}