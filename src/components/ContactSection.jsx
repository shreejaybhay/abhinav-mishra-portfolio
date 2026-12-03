"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./Icons";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "General Inquiry",
  message: "",
};

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [copyError, setCopyError] = useState(false);
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");
  const [briefCopied, setBriefCopied] = useState(false);

  const copyTimerRef = useRef(null);
  const statusTimerRef = useRef(null);

  useEffect(() => {
    const handleSelectTopic = (event) => {
      const topic = event?.detail;
      if (typeof topic === "string" && topic) {
        setFormState((prev) => ({ ...prev, subject: topic }));
      }
    };

    window.addEventListener("portfolio:select-topic", handleSelectTopic);
    return () => {
      window.removeEventListener("portfolio:select-topic", handleSelectTopic);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const showTransientStatus = (message, onDone) => {
    setStatusMessage(message);
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = setTimeout(() => {
      setStatusMessage("");
      if (onDone) onDone();
    }, 5000);
  };

  const handleCopy = async (value, field) => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(value);
      setCopyError(false);
      setCopiedField(field);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
      setCopyError(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopyError(false), 3500);
    }
  };

  const validate = () => {
    const nextErrors = {};
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message) {
      nextErrors.message = "Please include a brief note about your inquiry.";
    }

    setErrors(nextErrors);
    const firstInvalid = ["name", "email", "message"].find(
      (field) => nextErrors[field]
    );
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return false;
    }
    return true;
  };

  const updateField = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanName = formState.name.trim();
    const cleanEmail = formState.email.trim();
    const cleanMessage = formState.message.trim();

    // Wire email API submission here when email service is ready.
    const subject = encodeURIComponent(
      `[Portfolio] ${formState.subject} — ${cleanName}`
    );
    const body = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\nTopic: ${formState.subject}\n\n${cleanMessage}`
    );
    window.location.href = `mailto:Abhinavm2108@gmail.com?subject=${subject}&body=${body}`;
    showTransientStatus(
      "Opening your email app. Your draft remains saved below."
    );
  };

  const handleCopyBrief = async () => {
    if (!validate()) return;

    const formatted = [
      `To: Abhinavm2108@gmail.com`,
      `Topic: ${formState.subject}`,
      `From: ${formState.name.trim()} (${formState.email.trim()})`,
      ``,
      formState.message.trim(),
    ].join("\n");

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(formatted);
      setBriefCopied(true);
      showTransientStatus("Formatted brief copied to clipboard.", () =>
        setBriefCopied(false)
      );
    } catch {
      setBriefCopied(false);
      showTransientStatus(
        "Clipboard access was blocked. Use Open in Email App or email Abhinavm2108@gmail.com directly."
      );
    }
  };

  const handleReset = () => {
    setFormState(INITIAL_FORM);
    setErrors({});
    setStatusMessage("");
    setBriefCopied(false);
  };

  const hasDraft = Boolean(
    formState.name.trim() ||
      formState.email.trim() ||
      formState.message.trim() ||
      formState.subject !== "General Inquiry"
  );

  const getFieldClass = (hasError) =>
    `w-full bg-bone border px-3.5 py-2.5 text-base leading-[1.5] text-ink placeholder:text-[#5B5954] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-0 ${
      hasError
        ? "border-red-700 focus-visible:border-red-700"
        : "border-ink/20 hover:border-ink/35 focus-visible:border-cobalt"
    }`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full py-20 sm:py-24 lg:py-28"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
          {/* Left Rail: Heading & Direct Contact Ledger */}
          <div className="lg:col-span-4 min-w-0">
            <p className="text-sm font-medium text-cobalt">Contact</p>
            <h2
              id="contact-heading"
              className="mt-2 font-sans font-semibold text-3xl sm:text-4xl leading-[1.12] tracking-[-0.025em] text-ink"
            >
              Get in touch.
            </h2>
            <p className="mt-3.5 text-base leading-[1.6] text-ink-muted max-w-[38ch] text-pretty">
              Direct conversations for maritime partnerships, software
              engineering, and advisory inquiries.
            </p>

            <span role="status" aria-live="polite" className="sr-only">
              {copiedField === "email"
                ? "Email address copied to clipboard"
                : copiedField === "phone"
                  ? "Phone number copied to clipboard"
                  : copyError
                    ? "Clipboard unavailable. Select contact text to copy manually."
                    : ""}
            </span>

            <dl className="mt-8 border-y border-ink/12 divide-y divide-ink/12">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <dt className="text-sm text-ink-muted">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href="mailto:Abhinavm2108@gmail.com"
                      className="text-base font-medium text-ink hover:text-cobalt transition-colors break-all focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
                    >
                      Abhinavm2108@gmail.com
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={() => handleCopy("Abhinavm2108@gmail.com", "email")}
                  className={`shrink-0 inline-flex items-center justify-center min-h-[44px] -my-1 px-4 text-sm font-medium border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer ${
                    copiedField === "email"
                      ? "border-cobalt text-cobalt bg-bone-soft"
                      : "border-ink/20 text-ink-muted hover:border-ink/45 hover:text-ink"
                  }`}
                >
                  {copiedField === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <dt className="text-sm text-ink-muted">Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href="tel:+918080535352"
                      className="text-base font-medium text-ink hover:text-cobalt transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
                    >
                      +91 80805 35352
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={() => handleCopy("+91 80805 35352", "phone")}
                  className={`shrink-0 inline-flex items-center justify-center min-h-[44px] -my-1 px-4 text-sm font-medium border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer ${
                    copiedField === "phone"
                      ? "border-cobalt text-cobalt bg-bone-soft"
                      : "border-ink/20 text-ink-muted hover:border-ink/45 hover:text-ink"
                  }`}
                >
                  {copiedField === "phone" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="py-4">
                <dt className="text-sm text-ink-muted">Location</dt>
                <dd className="mt-0.5 text-base font-medium text-ink">
                  Mumbai, Maharashtra
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-sm text-ink-muted">Office Hours</dt>
                <dd className="mt-0.5 text-base font-medium text-ink tabular-nums">
                  Mon–Sat · IST
                </dd>
              </div>
            </dl>

            {copyError && (
              <p className="mt-3 text-sm font-medium text-red-700">
                Clipboard blocked by browser — highlight the text above to copy.
              </p>
            )}
          </div>

          {/* Right Rail: Inquiry Composer Surface */}
          <div className="lg:col-span-7 lg:col-start-6 min-w-0 bg-bone-soft border border-ink/12 p-6 sm:p-9 lg:p-11">
            <div className="pb-6 mb-7 border-b border-ink/12 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-sans font-semibold text-lg text-ink">
                Inquiry Composer
              </h3>
              <span className="text-sm text-ink-muted">
                Opens your email client or copies a formatted brief
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    value={formState.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Your name"
                    className={getFieldClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 text-sm font-medium text-red-700"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    value={formState.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="name@company.com"
                    className={getFieldClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 text-sm font-medium text-red-700"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-ink mb-2"
                >
                  Topic
                </label>
                <div className="relative">
                  <select
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={(e) => updateField("subject", e.target.value)}
                    className={`${getFieldClass(false)} appearance-none pr-10 cursor-pointer`}
                  >
                    <option value="General Inquiry" className="bg-bone text-ink">
                      General Inquiry
                    </option>
                    <option
                      value="Hari Om Thalassic"
                      className="bg-bone text-ink"
                    >
                      Hari Om Thalassic
                    </option>
                    <option
                      value="CRESCENT TECHWORKS INNOVATIONS LLP"
                      className="bg-bone text-ink"
                    >
                      CRESCENT TECHWORKS INNOVATIONS LLP
                    </option>
                    <option
                      value="Crescent Technovate Private Limited"
                      className="bg-bone text-ink"
                    >
                      Crescent Technovate Private Limited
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
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-ink mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  value={formState.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder="Share context on your project, partnership, or timeline"
                  className={`${getFieldClass(Boolean(errors.message))} resize-y`}
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-1.5 text-sm font-medium text-red-700"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="submit"
                  className="group inline-flex items-center justify-between w-full sm:w-[224px] h-[48px] bg-cobalt hover:bg-cobalt-hover text-white px-6 text-sm font-medium active:scale-[0.96] transition-[background-color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer"
                >
                  <span>Open in Email App</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center w-full sm:w-auto min-w-[160px] h-[48px] px-6 bg-bone border border-ink/20 hover:border-ink/45 text-sm font-medium text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer"
                >
                  {briefCopied ? "Brief Copied" : "Copy Brief"}
                </button>

                {hasDraft && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center min-h-[44px] px-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer sm:ml-auto"
                  >
                    Clear
                  </button>
                )}
              </div>

              {statusMessage && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-sm font-medium text-cobalt"
                >
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}