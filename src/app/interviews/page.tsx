"use client";

import SideBar from "@/components/SideBar";
import {
  applications,
  type JobApplication,
} from "@/data/jobApplications";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";

// Show interview cards directly from the shared local application details.
const interviewApplications = applications.filter(
  (application) => application.status === "Interview",
);

export default function InterviewsPage() {
  const [selectedApplication, setSelectedApplication] =
    useState<JobApplication | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const resumeButtonRef = useRef<HTMLButtonElement>(null);

  // Open the resume preview with a short entrance animation.
  function openResume(
    application: JobApplication,
    event: MouseEvent<HTMLButtonElement>,
  ) {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }

    resumeButtonRef.current = event.currentTarget;
    setSelectedApplication(application);
    setIsModalVisible(false);
    window.requestAnimationFrame(() => setIsModalVisible(true));
  }

  // Animate the preview out before removing it from the page.
  const closeResume = useCallback(() => {
    setIsModalVisible(false);

    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
    }

    closeTimer.current = window.setTimeout(() => {
      setSelectedApplication(null);
      closeTimer.current = null;
    }, 220);
  }, []);

  // Support Escape, lock background scrolling, and restore focus after closing.
  useEffect(() => {
    if (!selectedApplication) {
      return;
    }

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeResume();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      resumeButtonRef.current?.focus();
    };
  }, [selectedApplication, closeResume]);

  // Clean up the exit-animation timer if this page unmounts.
  useEffect(
    () => () => {
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
      }
    },
    [],
  );

  return (
    <div className="flex min-h-screen bg-[#f5f6fb]">
      <div className="hidden shrink-0 md:block">
        <SideBar />
      </div>

      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1500px] px-5 py-7 sm:px-8 sm:py-9 lg:px-11 lg:py-11">
          <div className="mb-8 flex items-center justify-between md:hidden">
            <span className="text-base font-semibold tracking-tight text-slate-900">
              northstar<span className="text-violet-600">.</span>
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-500">
              Career workspace
            </span>
          </div>

          <header className="relative overflow-hidden rounded-[26px] border border-white bg-white px-6 py-7 shadow-[0_12px_42px_-28px_rgba(27,30,70,0.28)] sm:px-9 sm:py-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-violet-100/80 blur-[75px]"
            />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600">
                  Your next conversation
                </p>
                <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                  Interviews
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                  A focused view of the applications moving into conversation.
                </p>
              </div>
              <div className="flex w-fit items-center gap-3 rounded-xl border border-violet-100 bg-violet-50/80 px-3.5 py-2.5 text-xs font-medium text-violet-800">
                <span className="h-2 w-2 animate-pulse rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                <span>
                  {interviewApplications.length}{" "}
                  {interviewApplications.length === 1
                    ? "interview-stage role"
                    : "interview-stage roles"}
                </span>
              </div>
            </div>
          </header>

          <div className="mt-8 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
            <section aria-labelledby="interview-list-heading">
              <div className="mb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Your pipeline
                </p>
                <h2
                  className="mt-1 text-xl font-semibold tracking-tight text-slate-900"
                  id="interview-list-heading"
                >
                  Interview applications
                </h2>
              </div>

              {interviewApplications.length > 0 ? (
                <div className="space-y-4">
                  {interviewApplications.map((application) => (
                    // Each card is mapped from the shared application data.
                    <article
                      className="group relative overflow-hidden rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_-24px_rgba(25,33,65,0.35)] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_18px_42px_-26px_rgba(91,75,232,0.35)] sm:p-6"
                      key={application.id}
                    >
                      <div className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full bg-violet-50 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span
                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[17px] text-lg font-semibold ${application.logoStyle}`}
                          >
                            {application.initials}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                              Company
                            </p>
                            <h3 className="mt-1 truncate text-base font-semibold text-slate-900">
                              {application.company}
                            </h3>
                            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-semibold text-violet-700 ring-1 ring-inset ring-violet-600/10">
                              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                              Interview stage
                            </span>
                          </div>
                        </div>

                        <button
                          aria-label={`Preview resume for ${application.company}`}
                          className="flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-xl border border-slate-200 bg-white text-slate-500 transition duration-200 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 sm:self-start"
                          onClick={(event) => openResume(application, event)}
                          type="button"
                        >
                          <svg
                            aria-hidden="true"
                            className="h-[19px] w-[19px]"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v5h5M9 13h6m-6 4h6"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.6"
                            />
                          </svg>
                        </button>
                      </div>

                      <div className="relative mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                        <div className="flex items-start gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                            <svg
                              aria-hidden="true"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <path
                                d="M7 3v3m10-3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v12H4V7a2 2 0 0 1 2-2Z"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.5"
                              />
                            </svg>
                          </span>
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">
                              Date applied
                            </p>
                            <p className="mt-1.5 text-xs font-medium text-slate-700">
                              {application.displayDate}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                            <svg
                              aria-hidden="true"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <path
                                d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.5"
                              />
                              <circle
                                cx="12"
                                cy="10"
                                r="2.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              />
                            </svg>
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">
                              Company location
                            </p>
                            <p className="mt-1.5 truncate text-xs font-medium text-slate-700">
                              {application.place}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-3">
                        <div className="min-w-0">
                          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                            Job role
                          </p>
                          <p className="mt-1 truncate text-xs font-semibold text-slate-700">
                            {application.jobRole}
                          </p>
                        </div>
                        <p className="truncate text-[10px] font-medium text-slate-400">
                          {application.resumeFile}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                  <p className="text-sm font-semibold text-slate-700">
                    No interview-stage applications yet
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Applications marked Interview will appear here.
                  </p>
                </div>
              )}
            </section>

            <aside className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#17142f] via-[#211d4b] to-[#302a6b] p-6 text-white shadow-[0_24px_70px_-38px_rgba(66,55,170,0.65)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 animate-pulse rounded-full bg-violet-400/20 blur-[65px]"
              />
              <div className="relative">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.08] text-cyan-200">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </span>
                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200">
                  A little reminder
                </p>
                <h2 className="mt-2 text-xl font-semibold leading-7 tracking-[-0.03em]">
                  You belong in the conversation.
                </h2>
                <p className="mt-3 text-xs leading-5 text-indigo-100/65">
                  Bring your curiosity, share your process, and remember that an
                  interview is a chance for both sides to learn.
                </p>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  <p className="flex items-center gap-2.5 text-[11px] text-indigo-100/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
                    Revisit the role and your application
                  </p>
                  <p className="flex items-center gap-2.5 text-[11px] text-indigo-100/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-200" />
                    Prepare a few thoughtful questions
                  </p>
                  <p className="flex items-center gap-2.5 text-[11px] text-indigo-100/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-200" />
                    Give yourself credit for getting here
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {selectedApplication && (
        <div
          className={`fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none ${
            isModalVisible ? "opacity-100" : "opacity-0"
          }`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeResume();
            }
          }}
        >
          <section
            aria-labelledby="resume-preview-title"
            aria-modal="true"
            className={`my-auto w-full max-w-[680px] overflow-hidden rounded-[26px] bg-white shadow-[0_35px_110px_-30px_rgba(10,12,30,0.65)] transition-all duration-300 motion-reduce:transition-none ${
              isModalVisible
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-5 scale-95 opacity-0"
            }`}
            role="dialog"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-[#17142f] via-[#211d4b] to-[#302a6b] px-5 py-5 text-white sm:px-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-24 h-52 w-52 animate-pulse rounded-full bg-violet-400/20 blur-[65px]"
              />
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-violet-100">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v5h5M9 13h6m-6 4h6"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.6"
                      />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-violet-200">
                      Resume preview
                    </p>
                    <h2
                      className="mt-1 truncate text-sm font-semibold sm:text-base"
                      id="resume-preview-title"
                    >
                      {selectedApplication.resumeFile}
                    </h2>
                    <p className="mt-1 truncate text-[11px] text-indigo-100/60">
                      {selectedApplication.company} · {selectedApplication.jobRole}
                    </p>
                  </div>
                </div>
                <button
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white/80 transition hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  onClick={closeResume}
                  ref={closeButtonRef}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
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
            </div>

            <div className="max-h-[70vh] overflow-y-auto bg-[#f4f5fa] p-4 sm:p-7">
              <div className="mx-auto max-w-[470px] rounded-xl border border-slate-200 bg-white px-6 py-7 shadow-[0_12px_35px_-24px_rgba(15,23,42,0.28)] sm:px-10 sm:py-9">
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <p className="text-xl font-semibold tracking-tight text-slate-900">
                      Alex Morgan
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedApplication.jobRole}
                    </p>
                    <p className="mt-2 text-[10px] text-slate-400">
                      alex.morgan@example.com · Portfolio available on request
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-100 to-cyan-100 text-sm font-semibold text-violet-700">
                    AM
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-violet-700">
                      Profile
                    </p>
                    <p className="mt-2 text-[11px] leading-5 text-slate-500">
                      Product designer who turns complex problems into thoughtful,
                      clear experiences. Focused on collaboration, craft, and
                      meaningful outcomes.
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-violet-700">
                      Experience
                    </p>
                    <div className="mt-2 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-800">
                          Product Designer
                        </p>
                        <p className="mt-1 text-[10px] text-slate-500">
                          Independent Studio · Remote
                        </p>
                      </div>
                      <span className="text-[9px] text-slate-400">2023 — 2026</span>
                    </div>
                    <div className="mt-3 space-y-2">
                      <span className="block h-1.5 w-full rounded-full bg-slate-100" />
                      <span className="block h-1.5 w-[88%] rounded-full bg-slate-100" />
                      <span className="block h-1.5 w-[72%] rounded-full bg-slate-100" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-violet-700">
                        Education
                      </p>
                      <p className="mt-2 text-[10px] font-medium text-slate-700">
                        B.Des., Interaction Design
                      </p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-violet-700">
                        Focus
                      </p>
                      <p className="mt-2 text-[10px] font-medium text-slate-700">
                        UX · Prototyping · Systems
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-7 border-t border-dashed border-slate-200 pt-4 text-center text-[9px] text-slate-400">
                  Sample preview only — no resume file is uploaded or stored here.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
