"use client";

import SideBar from "@/components/SideBar";
import {
  applications,
  type ApplicationStatus,
  type JobApplication,
} from "@/data/jobApplications";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";

type StatusFilter = ApplicationStatus | "All applications";
type SortOrder = "ascending" | "descending";

const statusStyles: Record<ApplicationStatus, string> = {
  Pending: "bg-slate-100 text-slate-600 ring-slate-500/10",
  Applied: "bg-blue-50 text-blue-700 ring-blue-600/10",
  Interview: "bg-violet-50 text-violet-700 ring-violet-600/10",
  Offer: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-600/10",
};

const statusOptions: ApplicationStatus[] = [
  "Pending",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

export default function MyApplicationsPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All applications");
  const [sortOrder, setSortOrder] = useState<SortOrder>("descending");
  const [selectedApplication, setSelectedApplication] =
    useState<JobApplication | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const resumeButtonRef = useRef<HTMLButtonElement>(null);

  // Filter and sort the sample applications locally by status and applied date.
  const visibleApplications = applications
    .filter(
      (application) =>
        statusFilter === "All applications" ||
        application.status === statusFilter,
    )
    .sort((first, second) => {
      const dateDifference =
        new Date(first.appliedDate).getTime() -
        new Date(second.appliedDate).getTime();

      return sortOrder === "ascending" ? dateDifference : -dateDifference;
    });

  // Animate the resume preview into view and remember the trigger for focus return.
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

  // Close the preview with an exit transition before removing it from the page.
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

  // Keep the dialog keyboard-accessible and restore focus after it closes.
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

  // Clear a pending close timer if the page unmounts while the dialog is animating.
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
                  Your job search, in focus
                </p>
                <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                  My applications
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                  Keep every opportunity moving forward, all in one place.
                </p>
              </div>
              <div className="flex w-fit items-center gap-3 rounded-xl border border-violet-100 bg-violet-50/80 px-3.5 py-2.5 text-xs font-medium text-violet-800">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                <span>{visibleApplications.length} applications shown</span>
              </div>
            </div>
          </header>

          <section aria-labelledby="applications-heading" className="mt-8">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Application pipeline
                </p>
                <h2
                  className="mt-1 text-xl font-semibold tracking-tight text-slate-900"
                  id="applications-heading"
                >
                  All opportunities
                </h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm transition focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-100/70">
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-slate-400"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M3 5h14M5.5 10h9M8 15h4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <span className="sr-only">Filter applications by status</span>
                  <select
                    className="min-w-0 bg-transparent text-xs font-medium text-slate-600 outline-none"
                    onChange={(event) =>
                      setStatusFilter(event.target.value as StatusFilter)
                    }
                    value={statusFilter}
                  >
                    <option>All applications</option>
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm transition focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-100/70">
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-slate-400"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M5 4v12m0 0 3-3m-3 3-3-3m13 3V4m0 0-3 3m3-3 3 3"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.4"
                    />
                  </svg>
                  <span className="sr-only">Sort applications by date</span>
                  <select
                    className="min-w-0 bg-transparent text-xs font-medium text-slate-600 outline-none"
                    onChange={(event) =>
                      setSortOrder(event.target.value as SortOrder)
                    }
                    value={sortOrder}
                  >
                    <option value="descending">Date: newest first</option>
                    <option value="ascending">Date: oldest first</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="hidden grid-cols-[minmax(160px,1.15fr)_minmax(190px,1.45fr)_minmax(115px,0.9fr)_minmax(120px,0.9fr)_72px] gap-4 px-5 pb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400 lg:grid">
              <span>Company</span>
              <span>Job role</span>
              <span>Status</span>
              <span>Applied date</span>
              <span className="text-center">Resume</span>
            </div>

            <div className="space-y-3">
              {visibleApplications.map((application) => (
                <article
                  className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_30px_-24px_rgba(25,33,65,0.35)] transition duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_15px_38px_-26px_rgba(91,75,232,0.32)] sm:p-5"
                  key={application.id}
                >
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(160px,1.15fr)_minmax(190px,1.45fr)_minmax(115px,0.9fr)_minmax(120px,0.9fr)_72px] lg:items-center">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-sm font-semibold ${application.logoStyle}`}
                      >
                        {application.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400 lg:hidden">
                          Company
                        </p>
                        <h3 className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                          {application.company}
                        </h3>
                      </div>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400 lg:hidden">
                        Job role
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-slate-700">
                        {application.jobRole}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400 lg:hidden">
                        Status
                      </p>
                      <span
                        className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${statusStyles[application.status]}`}
                      >
                        {application.status}
                      </span>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400 lg:hidden">
                        Applied date
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-600">
                        {application.displayDate}
                      </p>
                    </div>

                    <div className="flex justify-start lg:justify-center">
                      <p className="mr-3 self-center text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400 lg:hidden">
                        Resume
                      </p>
                      <button
                        aria-label={`Preview resume for ${application.company}`}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition duration-200 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 group-hover:scale-105"
                        onClick={(event) => openResume(application, event)}
                        type="button"
                      >
                        <svg
                          aria-hidden="true"
                          className="h-[18px] w-[18px]"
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
                  </div>
                </article>
              ))}

              {visibleApplications.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                  <p className="text-sm font-semibold text-slate-700">
                    No applications in this status yet
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Try another filter to see more opportunities.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>


      {/* //Modal */}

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

                      {/* //Select cheytha resume le name */}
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
                      Product Designer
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
