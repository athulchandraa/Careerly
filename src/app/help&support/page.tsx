"use client";

import SideBar from "@/components/SideBar";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";

type FAQStep = {
  instruction: string;
  href?: string;
  linkText?: string;
};

type FAQ = {
  question: string;
  answer: string;
  steps: FAQStep[];
};

const faqs: FAQ[] = [
  {
    question: "How do I add a job application?",
    answer: "Add the role details to your tracker in a few quick steps:",
    steps: [
      {
        instruction: "Open the application form.",
        href: "/add-application",
        linkText: "Go to Add Application",
      },
      {
        instruction: "Enter the company, role, location, and application details.",
      },
      {
        instruction: "Choose the current status and save the application.",
      },
    ],
  },
  {
    question: "Where can I see or update my application status?",
    answer: "Use your application list to keep every opportunity up to date:",
    steps: [
      {
        instruction: "Open your application list.",
        href: "/my-applications",
        linkText: "View My Applications",
      },
      {
        instruction:
          "Find the company or role you want to update and open its details.",
      },
      {
        instruction:
          "Change the status to reflect your latest progress, such as Interview or Offer.",
      },
    ],
  },
  {
    question: "How do I set a reminder for a follow-up or interview?",
    answer: "Create a reminder so an important date stays on your radar:",
    steps: [
      {
        instruction: "Open the reminders page.",
        href: "/reminders",
        linkText: "Go to Reminders",
      },
      {
        instruction:
          "Enter a short subject, such as “Follow up with recruiter,” and choose a date.",
      },
      {
        instruction: "Select Set reminder. Your reminder will appear as a card.",
      },
    ],
  },
  {
    question: "How can I view my resumes?",
    answer: "Browse the resume examples in your resume library:",
    steps: [
      {
        instruction: "Open My Resumes.",
        href: "/resumes",
        linkText: "Go to My Resumes",
      },
      {
        instruction:
          "Choose the document icon or Preview on a resume card to open its preview.",
      },
    ],
  },
  {
    question: "Where can I keep notes and update my profile?",
    answer: "Use Notes for quick thoughts and My Profile for your career details:",
    steps: [
      {
        instruction: "Add and search your career notes.",
        href: "/notes",
        linkText: "Open Notes",
      },
      {
        instruction: "Review or edit your personal and qualification details.",
        href: "/my-profile",
        linkText: "Open My Profile",
      },
    ],
  },
];

const inputClassName =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70";

export default function HelpSupportPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactNotice, setContactNotice] = useState("");

  // Allow the contact dialog to close with the Escape key.
  useEffect(() => {
    if (!isContactOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsContactOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isContactOpen]);

  // Keep the contact form front-end only; do not send or store a request.
  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setContactNotice(
      "This demo has no support connection, so your request was not sent or stored.",
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f5f6fb]">
      {/* Desktop navigation */}
      <div className="hidden shrink-0 md:block">
        <SideBar />
      </div>

      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1080px] px-5 py-7 sm:px-8 sm:py-9 lg:px-11 lg:py-11">
          {/* Mobile workspace label */}
          <div className="mb-8 flex items-center justify-between md:hidden">
            <span className="text-base font-semibold tracking-tight text-slate-900">
              northstar<span className="text-violet-600">.</span>
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-500">
              Career workspace
            </span>
          </div>

          {/* Help page heading */}
          <header className="mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600">
              Help center
            </p>
            <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
              How can we help?
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Find quick, step-by-step answers to common questions about your career workspace.
            </p>
          </header>

          {/* Frequently asked questions */}
          <section aria-labelledby="faq-heading">
            <div className="mb-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Quick answers
              </p>
              <h2
                className="mt-1 text-lg font-semibold tracking-tight text-slate-900"
                id="faq-heading"
              >
                Frequently asked questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFAQ === index;
                const answerId = `faq-answer-${index}`;

                return (
                  <article
                    className={`overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_-24px_rgba(25,33,65,0.35)] transition duration-200 ${
                      isOpen
                        ? "border-violet-200 shadow-[0_14px_35px_-28px_rgba(91,75,232,0.45)]"
                        : "border-slate-200/80 hover:border-violet-100"
                    }`}
                    key={faq.question}
                  >
                    <h3>
                      <button
                        aria-controls={answerId}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                        onClick={() =>
                          setOpenFAQ((current) => (current === index ? null : index))
                        }
                        type="button"
                      >
                        <span className="flex items-center gap-3.5">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                              isOpen
                                ? "bg-violet-600 text-white"
                                : "bg-violet-50 text-violet-600"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm font-semibold leading-6 text-slate-800 sm:text-[15px]">
                            {faq.question}
                          </span>
                        </span>
                        <svg
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-violet-600" : ""
                          }`}
                          fill="none"
                          viewBox="0 0 20 20"
                        >
                          <path
                            d="m5 7.5 5 5 5-5"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.6"
                          />
                        </svg>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        className="border-t border-slate-100 px-5 pb-5 pt-4 sm:px-6 sm:pb-6"
                        id={answerId}
                      >
                        <p className="text-sm leading-6 text-slate-500">
                          {faq.answer}
                        </p>
                        {/* Numbered command steps for this FAQ answer */}
                        <ol className="mt-4 space-y-3">
                          {faq.steps.map((step, stepIndex) => (
                            <li
                              className="flex items-start gap-3"
                              key={`${faq.question}-${step.instruction}`}
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-50 text-[10px] font-semibold text-violet-700">
                                {stepIndex + 1}
                              </span>
                              <div className="text-xs leading-5 text-slate-600">
                                <span>{step.instruction}</span>
                                {step.href && step.linkText && (
                                  <Link
                                    className="ml-1.5 inline-flex items-center gap-1 font-semibold text-violet-700 underline decoration-violet-200 underline-offset-2 transition hover:text-violet-900"
                                    href={step.href}
                                  >
                                    {step.linkText}
                                    <svg
                                      aria-hidden="true"
                                      className="h-3 w-3"
                                      fill="none"
                                      viewBox="0 0 16 16"
                                    >
                                      <path
                                        d="M3 8h10m-4-4 4 4-4 4"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.4"
                                      />
                                    </svg>
                                  </Link>
                                )}
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* Contact customer executive option */}
          <section className="mt-8 overflow-hidden rounded-[24px] bg-gradient-to-br from-[#17172f] via-[#222049] to-[#302a67] p-6 text-white shadow-[0_20px_55px_-30px_rgba(36,32,89,0.6)] sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-violet-200 ring-1 ring-white/10">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M4 5h16v12H8l-4 4V5Zm4 5h8m-8 4h5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-violet-200">
                  Need a person?
                </p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight">
                  Contact a customer executive
                </h2>
                <p className="mt-1.5 max-w-lg text-xs leading-5 text-slate-300">
                  Open a support request form. It is a front-end preview and won&apos;t send or save your message.
                </p>
              </div>
            </div>
            <button
              className="mt-5 inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 text-xs font-semibold text-violet-800 transition hover:-translate-y-0.5 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mt-0"
              onClick={() => {
                setContactNotice("");
                setIsContactOpen(true);
              }}
              type="button"
            >
              Contact support
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  d="M4 10h12m-5-5 5 5-5 5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                />
              </svg>
            </button>
          </section>
        </div>
      </main>

      {/* Client-only customer executive contact dialog */}
      {isContactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-[3px] sm:items-center sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsContactOpen(false);
          }}
        >
          <section
            aria-labelledby="contact-dialog-heading"
            aria-modal="true"
            className="w-full max-w-lg rounded-t-[24px] bg-white p-5 shadow-[0_30px_90px_-25px_rgba(15,23,42,0.45)] sm:rounded-[24px] sm:p-7"
            role="dialog"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-600">
                  Customer support
                </p>
                <h2
                  className="mt-1 text-xl font-semibold tracking-tight text-slate-950"
                  id="contact-dialog-heading"
                >
                  Contact an executive
                </h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Share what you need help with. This demo won&apos;t send or store your request.
                </p>
              </div>
              <button
                aria-label="Close contact form"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-violet-500"
                onClick={() => setIsContactOpen(false)}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="m5 5 10 10M15 5 5 15"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.7"
                  />
                </svg>
              </button>
            </div>

            <form className="mt-5 space-y-4" onSubmit={handleContactSubmit}>
              <label
                className="block text-xs font-medium text-slate-700"
                htmlFor="support-email"
              >
                Your email
                <input
                  autoComplete="email"
                  className={`${inputClassName} mt-2`}
                  id="support-email"
                  onChange={(event) => setContactEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={contactEmail}
                />
              </label>
              <label
                className="block text-xs font-medium text-slate-700"
                htmlFor="support-message"
              >
                How can we help?
                <textarea
                  className={`${inputClassName} mt-2 min-h-28 resize-y`}
                  id="support-message"
                  onChange={(event) => setContactMessage(event.target.value)}
                  placeholder="Tell us what you need help with..."
                  required
                  rows={4}
                  value={contactMessage}
                />
              </label>
              {contactNotice && (
                <p
                  className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs leading-5 text-amber-800"
                  role="status"
                >
                  {contactNotice}
                </p>
              )}
              <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                <button
                  className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-violet-500"
                  onClick={() => setIsContactOpen(false)}
                  type="button"
                >
                  Close
                </button>
                <button
                  className="h-10 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                  type="submit"
                >
                  Prepare request
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
