import SideBar from "@/components/SideBar";
import CareerAdviceCarousel from "@/components/CareerAdviceCarousel";

type ApplicationStatus = "Interview" | "In review" | "Applied" | "Offer";

type JobApplication = {
  id: number;
  company: string;
  initials: string;
  jobRole: string;
  appliedDate: string;
  status: ApplicationStatus;
  logoStyle: string;
};

const applications: JobApplication[] = [
  {
    id: 1,
    company: "Figma",
    initials: "F",
    jobRole: "Senior Product Designer",
    appliedDate: "December 06, 2026",
    status: "Interview",
    logoStyle: "bg-violet-100 text-violet-700",
  },
  {
    id: 2,
    company: "Northstar Labs",
    initials: "N",
    jobRole: "Product Designer",
    appliedDate: "December 04, 2026",
    status: "In review",
    logoStyle: "bg-cyan-100 text-cyan-700",
  },
  {
    id: 3,
    company: "Stripe",
    initials: "S",
    jobRole: "UX Researcher",
    appliedDate: "December 02, 2026",
    status: "Applied",
    logoStyle: "bg-indigo-100 text-indigo-700",
  },
  {
    id: 4,
    company: "Notion",
    initials: "N",
    jobRole: "Design Systems Engineer",
    appliedDate: "November 28, 2026",
    status: "Offer",
    logoStyle: "bg-amber-100 text-amber-700",
  },
];

const statusStyles: Record<ApplicationStatus, string> = {
  Interview: "bg-violet-50 text-violet-700 ring-violet-600/10",
  "In review": "bg-blue-50 text-blue-700 ring-blue-600/10",
  Applied: "bg-slate-100 text-slate-600 ring-slate-500/10",
  Offer: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
};

export default function UserDashboardPage() {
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
                  Your dashboard
                </p>
                <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                  Good morning, Alex.
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                  Your next opportunity is taking shape. Here&apos;s a look at
                  the roles you&apos;re moving forward.
                </p>
              </div>
              <div className="flex w-fit items-center gap-2 rounded-xl border border-violet-100 bg-violet-50/80 px-3.5 py-2.5 text-xs font-medium text-violet-800">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                <span>{applications.length} applications in progress</span>
              </div>
            </div>
          </header>

          <section aria-labelledby="applications-heading" className="mt-9">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Your pipeline
                </p>
                <h2
                  className="mt-1 text-xl font-semibold tracking-tight text-slate-900"
                  id="applications-heading"
                >
                  Recent applications
                </h2>
              </div>
              <p className="text-xs text-slate-400">A little progress, every day.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
              {applications.map((application) => {
                // Map each sample application to a reusable card for real data later.
                return (
                  <article
                    className="group relative overflow-hidden rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_-24px_rgba(25,33,65,0.35)] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_18px_42px_-26px_rgba(91,75,232,0.35)] sm:p-6"
                    key={application.id}
                  >
                    <div className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full bg-violet-50 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="relative flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] text-lg font-semibold ${application.logoStyle}`}
                        >
                          {application.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                            Company
                          </p>
                          <h3 className="mt-1 truncate text-sm font-semibold text-slate-900">
                            {application.company}
                          </h3>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${statusStyles[application.status]}`}
                      >
                        {application.status}
                      </span>
                    </div>

                    <div className="relative mt-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Job role
                      </p>
                      <p className="mt-1.5 min-h-6 text-[15px] font-semibold leading-6 tracking-[-0.02em] text-slate-800">
                        {application.jobRole}
                      </p>
                    </div>

                    <div className="relative mt-5 flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                          Applied date
                        </p>
                        <p className="mt-1.5 truncate text-xs font-medium text-slate-600">
                          {application.appliedDate}
                        </p>
                      </div>
                      <button
                        aria-label={`View ${application.jobRole} at ${application.company}`}
                        className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                        type="button"
                      >
                        View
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
              })}
            </div>
          </section>

          <CareerAdviceCarousel />
        </div>
      </main>
    </div>
  );
}
