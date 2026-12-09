"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import SideBar from "@/components/SideBar";

const fieldClassName =
  "h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70";

const selectClassName = `${fieldClassName} appearance-none pr-10`;

export default function AddApplicationPage() {
  const [message, setMessage] = useState("");

  // Keep the form interactive without sending or storing data on a backend.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Details are ready. Connect your backend when you want to save applications.");
  }

  return (
    <div className="flex min-h-screen bg-[#f5f6fb]">
      <div className="hidden shrink-0 md:block">
        <SideBar />
      </div>

      <main className="relative min-w-0 flex-1 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-40 h-[28rem] w-[28rem] animate-pulse rounded-full bg-violet-200/50 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-1/4 h-[25rem] w-[25rem] rounded-full bg-cyan-100/60 blur-[110px]"
        />

        <div className="relative mx-auto max-w-[1180px] px-5 py-7 sm:px-8 sm:py-9 lg:px-11 lg:py-11">
          <div className="mb-8 flex items-center justify-between md:hidden">
            <span className="text-base font-semibold tracking-tight text-slate-900">
              northstar<span className="text-violet-600">.</span>
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-500">
              Career workspace
            </span>
          </div>

          <header className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600">
                Make your next move count
              </p>
              <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                Add an application
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Keep every opportunity organized, from the first application
                to the final conversation.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-[0_12px_35px_-25px_rgba(27,30,70,0.3)] backdrop-blur">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <svg
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M12 5v14m-7-7h14"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>
              <span>
                <span className="block text-xs font-semibold text-slate-800">
                  New opportunity
                </span>
                <span className="mt-0.5 block text-[10px] text-slate-400">
                  Add it to your pipeline
                </span>
              </span>
            </div>
          </header>

          <form
            className="overflow-hidden rounded-[26px] border border-white bg-white shadow-[0_18px_60px_-38px_rgba(27,30,70,0.3)]"
            onSubmit={handleSubmit}
          >
            <div className="h-1.5 bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-300" />

            <div className="px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 text-violet-700">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Zm0 0 8 4.5m8-4.5-8 4.5m0 0V21m4-15-8 4.5"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Opportunity details
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Fields marked <span className="text-violet-600">*</span>{" "}
                      are required
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-500">
                  Job tracker
                </span>
              </div>

              {/* Core role and company information. */}
              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="company-name"
                  >
                    Company name <span className="text-violet-600">*</span>
                  </label>
                  <input
                    autoComplete="organization"
                    className={fieldClassName}
                    id="company-name"
                    name="companyName"
                    placeholder="e.g. Northstar Labs"
                    required
                    type="text"
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="job-role"
                  >
                    Job role <span className="text-violet-600">*</span>
                  </label>
                  <input
                    className={fieldClassName}
                    id="job-role"
                    name="jobRole"
                    placeholder="e.g. Product Designer"
                    required
                    type="text"
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="place"
                  >
                    Place <span className="text-violet-600">*</span>
                  </label>
                  <input
                    autoComplete="address-level2"
                    className={fieldClassName}
                    id="place"
                    name="place"
                    placeholder="City, state, or country"
                    required
                    type="text"
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="job-type"
                  >
                    Employment type <span className="text-violet-600">*</span>
                  </label>
                  <div className="relative">
                    <select
                      className={selectClassName}
                      defaultValue=""
                      id="job-type"
                      name="type"
                      required
                    >
                      <option disabled value="">
                        Choose employment type
                      </option>
                      <option value="Full Time">Full Time</option>
                      <option value="PartTime">PartTime</option>
                      <option value="Internship">Internship</option>
                      <option value="Contract">Contract</option>
                      <option value="Freelance">Freelance</option>
                    </select>
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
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
                  </div>
                </div>

                <div>
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="work-mode"
                  >
                    Work mode <span className="text-violet-600">*</span>
                  </label>
                  <div className="relative">
                    <select
                      className={selectClassName}
                      defaultValue=""
                      id="work-mode"
                      name="workMode"
                      required
                    >
                      <option disabled value="">
                        Choose work mode
                      </option>
                      <option value="On site">On site</option>
                      <option value="Remote">Remote</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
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
                  </div>
                </div>

                <div>
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="status"
                  >
                    Application status
                  </label>
                  {/* Keep Pending selected as the initial status for a new application. */}
                  <div className="relative">
                    <select
                      className={selectClassName}
                      defaultValue="Pending"
                      id="status"
                      name="status"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Offer">Offer</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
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
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="resume"
                  >
                    Resume <span className="text-violet-600">*</span>
                  </label>
                  {/* This is a native file picker only; no upload middleware or file processing is used. */}
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3 transition duration-200 hover:border-violet-300 hover:bg-violet-50/40">
                    <input
                      accept=".pdf,.doc,.docx"
                      className="block w-full cursor-pointer text-xs text-slate-500 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-violet-100 file:px-4 file:py-2.5 file:text-xs file:font-semibold file:text-violet-700 transition hover:file:bg-violet-200"
                      id="resume"
                      name="resume"
                      required
                      type="file"
                    />
                    <p className="ml-1 mt-2 text-[10px] text-slate-400">
                      PDF or Word document
                    </p>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="job-description"
                  >
                    Job description{" "}
                    <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <textarea
                    className="min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70"
                    id="job-description"
                    name="jobDescription"
                    placeholder="Add a few details about the role..."
                    rows={4}
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="job-link"
                  >
                    Job link{" "}
                    <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <input
                    className={fieldClassName}
                    id="job-link"
                    name="jobLink"
                    placeholder="https://company.com/careers/role"
                    type="url"
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-xs font-medium text-slate-700"
                    htmlFor="notes"
                  >
                    Notes{" "}
                    <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <input
                    className={fieldClassName}
                    id="notes"
                    name="notes"
                    placeholder="Add a reminder or quick note"
                    type="text"
                  />
                </div>
              </div>

              {message && (
                <p
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-xs leading-5 text-violet-800"
                  role="status"
                >
                  {message}
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
              <p className="text-[11px] text-slate-400">
                Your application details stay on this page in the current demo.
              </p>
              <div className="flex items-center gap-3">
                <Link
                  className="inline-flex h-11 items-center justify-center rounded-xl px-4 text-xs font-semibold text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-800"
                  href="/user_dashboard"
                >
                  Cancel
                </Link>
                <button
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b4be8] via-[#6655eb] to-[#754fe0] px-5 text-xs font-semibold text-white shadow-lg shadow-violet-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 active:translate-y-0"
                  type="submit"
                >
                  Save application
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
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
              </div>
            </div>
          </form>

          <p className="mt-5 text-center text-[10px] text-slate-400">
            One thoughtful step closer to your next opportunity.
          </p>
        </div>
      </main>
    </div>
  );
}
