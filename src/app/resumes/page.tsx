"use client";

import SideBar from "@/components/SideBar";
import { useEffect, useState } from "react";

type Resume = {
  id: number;
  title: string;
  fileName: string;
  role: string;
  uploadedAt: string;
  summary: string;
  experience: string;
  education: string;
  skills: string[];
  accent: string;
};

const resumes: Resume[] = [
  {
    id: 1,
    title: "Product Designer",
    fileName: "Jordan_Lee_Product_Designer.pdf",
    role: "Product Designer",
    uploadedAt: "2026-12-08",
    summary:
      "Product designer who turns complex problems into thoughtful, accessible digital experiences. Enjoys partnering closely with research and engineering teams to bring ideas to life.",
    experience:
      "Product Designer · Northstar Labs\n2023 — Present\nLed end-to-end design for key product experiences, improving onboarding and helping teams make clearer, user-centered decisions.",
    education:
      "B.A. Interaction Design\nCalifornia College of the Arts",
    skills: ["Product design", "Figma", "Prototyping", "Design systems", "Research"],
    accent: "from-violet-500 to-indigo-500",
  },
  {
    id: 2,
    title: "UX Researcher",
    fileName: "Jordan_Lee_UX_Research.pdf",
    role: "UX Researcher",
    uploadedAt: "2026-11-26",
    summary:
      "Curious UX researcher combining qualitative and quantitative methods to uncover user needs and help product teams build with confidence.",
    experience:
      "UX Research Associate · Fieldwork Studio\n2022 — Present\nPlanned and facilitated interviews, usability studies, and synthesis workshops across web and mobile products.",
    education: "B.S. Human-Computer Interaction\nUniversity of Washington",
    skills: ["User interviews", "Usability testing", "Research planning", "Synthesis"],
    accent: "from-cyan-500 to-blue-500",
  },
  {
    id: 3,
    title: "Visual Designer",
    fileName: "Jordan_Lee_Visual_Design.pdf",
    role: "Visual Designer",
    uploadedAt: "2026-11-12",
    summary:
      "Visual designer with a strong foundation in brand, layout, and digital craft. Creates clear, engaging visual systems across product and marketing touchpoints.",
    experience:
      "Visual Designer · Good Studio\n2021 — 2024\nBuilt visual concepts and reusable design assets for product launches, campaign work, and brand refreshes.",
    education: "B.F.A. Graphic Design\nCalifornia State University",
    skills: ["Visual design", "Illustration", "Typography", "Figma", "Brand systems"],
    accent: "from-amber-400 to-orange-500",
  },
];

function formatUploadDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

function ResumeFileIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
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
  );
}

function ResumeCard({
  resume,
  onOpen,
}: {
  resume: Resume;
  onOpen: (resume: Resume) => void;
}) {
  return (
    <article className="group relative overflow-hidden rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_-24px_rgba(25,33,65,0.35)] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_18px_42px_-26px_rgba(91,75,232,0.35)] sm:p-6">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-14 h-32 w-32 rounded-full bg-gradient-to-br ${resume.accent} opacity-[0.07] blur-2xl transition-opacity duration-300 group-hover:opacity-15`}
      />
      <div className="relative flex items-start justify-between gap-4">
        <button
          aria-label={`Open ${resume.title} resume preview`}
          className={`flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[18px] bg-gradient-to-br ${resume.accent} text-white shadow-lg shadow-violet-950/10 transition duration-300 group-hover:scale-105 group-hover:shadow-violet-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500`}
          onClick={() => onOpen(resume)}
          type="button"
        >
          <ResumeFileIcon />
        </button>
        <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          Available
        </span>
      </div>

      <div className="relative mt-5">
        <h2 className="text-[15px] font-semibold tracking-[-0.02em] text-slate-900">
          {resume.title}
        </h2>
        <p className="mt-1 truncate text-xs text-slate-400" title={resume.fileName}>
          {resume.fileName}
        </p>
      </div>

      <div className="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">
            Uploaded
          </p>
          <time
            className="mt-1 block text-xs font-medium text-slate-600"
            dateTime={resume.uploadedAt}
          >
            {formatUploadDate(resume.uploadedAt)}
          </time>
        </div>
        <button
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
          onClick={() => onOpen(resume)}
          type="button"
        >
          Preview
          <svg
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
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
    </article>
  );
}

function ResumePreview({ resume }: { resume: Resume }) {
  return (
    <div className="mx-auto min-h-[620px] max-w-[760px] bg-white px-7 py-8 shadow-[0_12px_42px_-24px_rgba(15,23,42,0.28)] sm:px-12 sm:py-11">
      <header className="border-b-2 border-violet-600 pb-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-600">
              Curriculum vitae
            </p>
            <h3 className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
              Jordan Lee
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-600">{resume.role}</p>
          </div>
          <div className="text-xs leading-5 text-slate-500 sm:text-right">
            <p>jordan.lee@example.com</p>
            <p>San Francisco, CA</p>
            <p>linkedin.com/in/jordanlee</p>
          </div>
        </div>
      </header>

      <div className="mt-7 space-y-6">
        <section>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700">
            Profile
          </h4>
          <p className="mt-2 text-xs leading-6 text-slate-600">{resume.summary}</p>
        </section>

        <section>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700">
            Experience
          </h4>
          <p className="mt-2 whitespace-pre-line text-xs leading-6 text-slate-600">
            {resume.experience}
          </p>
        </section>

        <section>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700">
            Education
          </h4>
          <p className="mt-2 whitespace-pre-line text-xs leading-6 text-slate-600">
            {resume.education}
          </p>
        </section>

        <section>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700">
            Skills
          </h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {resume.skills.map((skill) => (
              <span
                className="rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600"
                key={skill}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function ResumesPage() {
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);

  // Close the resume preview when Escape is pressed.
  useEffect(() => {
    if (!selectedResume) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedResume(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedResume]);

  return (
    <div className="flex min-h-screen bg-[#f5f6fb]">
      {/* Desktop navigation */}
      <div className="hidden shrink-0 md:block">
        <SideBar />
      </div>

      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1180px] px-5 py-7 sm:px-8 sm:py-9 lg:px-11 lg:py-11">
          {/* Mobile workspace label */}
          <div className="mb-8 flex items-center justify-between md:hidden">
            <span className="text-base font-semibold tracking-tight text-slate-900">
              northstar<span className="text-violet-600">.</span>
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-500">
              Career workspace
            </span>
          </div>

          {/* Page heading and resume count */}
          <header className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600">
                Your documents
              </p>
              <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                My resumes
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Keep your resume versions together and preview each one in a moment.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-[0_12px_35px_-25px_rgba(27,30,70,0.3)] backdrop-blur">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-sm font-semibold text-violet-700">
                {resumes.length}
              </span>
              <span>
                <span className="block text-xs font-semibold text-slate-800">
                  Resume versions
                </span>
                <span className="mt-0.5 block text-[10px] text-slate-400">
                  Ready to preview
                </span>
              </span>
            </div>
          </header>

          {/* Resume cards */}
          <section aria-labelledby="resume-library-heading">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Resume library
                </p>
                <h2
                  className="mt-1 text-lg font-semibold tracking-tight text-slate-900"
                  id="resume-library-heading"
                >
                  Your documents
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                Select a document icon to open its preview
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {resumes.map((resume) => (
                <ResumeCard
                  key={resume.id}
                  onOpen={setSelectedResume}
                  resume={resume}
                />
              ))}
            </div>
          </section>

          {/* Local-only data notice */}
          <p className="mt-7 text-center text-[11px] text-slate-400">
            These example resumes are shown locally. No files are uploaded or sent to a server.
          </p>
        </div>
      </main>

      {/* Resume preview modal */}
      {selectedResume && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-0 backdrop-blur-[3px] sm:items-center sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedResume(null);
          }}
        >
          <section
            aria-labelledby="resume-preview-heading"
            aria-modal="true"
            className="flex max-h-[96vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[24px] bg-[#f4f5f9] shadow-[0_30px_90px_-25px_rgba(15,23,42,0.45)] sm:rounded-[24px]"
            role="dialog"
          >
            {/* Modal header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-7">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${selectedResume.accent} text-white`}
                >
                  <ResumeFileIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h2
                    className="truncate text-sm font-semibold text-slate-900"
                    id="resume-preview-heading"
                  >
                    {selectedResume.fileName}
                  </h2>
                  <p className="mt-0.5 text-[10px] text-slate-400">
                    Uploaded {formatUploadDate(selectedResume.uploadedAt)}
                  </p>
                </div>
              </div>
              <button
                aria-label="Close resume preview"
                className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-violet-500"
                onClick={() => setSelectedResume(null)}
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

            {/* Resume document preview */}
            <div className="overflow-y-auto p-4 sm:p-7">
              <ResumePreview resume={selectedResume} />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
