"use client";

import SideBar from "@/components/SideBar";
import { useState, type FormEvent } from "react";

type Reminder = {
  id: number;
  subject: string;
  date: string;
};

const initialReminders: Reminder[] = [
  { id: 1, subject: "Follow up with the Figma recruiter", date: "2026-12-11" },
  { id: 2, subject: "Prepare for Northstar interview", date: "2026-12-14" },
  { id: 3, subject: "Send portfolio to hiring manager", date: "2026-12-18" },
];

const inputClassName =
  "h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70";

function formatReminderDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

function CalendarIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M7 3v3m10-3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v12H4V7a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function ReminderCard({
  reminder,
  onDelete,
}: {
  reminder: Reminder;
  onDelete: (id: number) => void;
}) {
  return (
    <article className="group relative overflow-hidden rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_-24px_rgba(25,33,65,0.35)] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_18px_42px_-26px_rgba(91,75,232,0.35)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-14 h-32 w-32 rounded-full bg-violet-100/70 blur-3xl transition-opacity duration-300 group-hover:opacity-0"
      />
      <div className="relative flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-colors group-hover:bg-violet-100">
          <CalendarIcon />
        </span>
        <button
          aria-label={`Delete reminder: ${reminder.subject}`}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          onClick={() => onDelete(reminder.id)}
          title="Delete reminder"
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-[18px] w-[18px]"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              d="M3.5 5.5h13m-11.5 0 .7 11h7.6l.7-11m-7.5 0V3.8h4.8v1.7m-4.1 3v5.5m3.4-5.5v5.5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>

      <div className="relative mt-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">
          Reminder subject
        </p>
        <h2 className="mt-1.5 min-h-12 text-[15px] font-semibold leading-6 tracking-[-0.02em] text-slate-900">
          {reminder.subject}
        </h2>
      </div>

      <div className="relative mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4">
        <CalendarIcon className="h-4 w-4 text-violet-500" />
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Reminder date
          </p>
          <time
            className="mt-1 block text-xs font-medium text-slate-600"
            dateTime={reminder.date}
          >
            {formatReminderDate(reminder.date)}
          </time>
        </div>
      </div>
    </article>
  );
}

export default function RemindersPage() {
  const [reminders, setReminders] = useState(initialReminders);
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  // Add a reminder to in-memory page state without sending it to a backend.
  function handleAddReminder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedSubject = subject.trim();
    if (!trimmedSubject || !date) return;

    setReminders((currentReminders) => {
      const nextId =
        currentReminders.reduce(
          (highestId, reminder) => Math.max(highestId, reminder.id),
          0,
        ) + 1;
      return [
        ...currentReminders,
        { id: nextId, subject: trimmedSubject, date },
      ].sort((first, second) => first.date.localeCompare(second.date));
    });
    setSubject("");
    setDate("");
    setMessage("Reminder added to this page.");
  }

  // Remove a reminder from the current page state.
  function handleDeleteReminder(id: number) {
    setReminders((currentReminders) =>
      currentReminders.filter((reminder) => reminder.id !== id),
    );
    setMessage("Reminder deleted.");
  }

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

          {/* Page heading and reminder count */}
          <header className="mb-7 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600">
                Stay on track
              </p>
              <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                Reminders
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Keep follow-ups and important career dates right in sight.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-[0_12px_35px_-25px_rgba(27,30,70,0.3)] backdrop-blur">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-sm font-semibold text-violet-700">
                {reminders.length}
              </span>
              <span>
                <span className="block text-xs font-semibold text-slate-800">
                  {reminders.length === 1 ? "Reminder" : "Reminders"}
                </span>
                <span className="mt-0.5 block text-[10px] text-slate-400">
                  On your schedule
                </span>
              </span>
            </div>
          </header>

          {/* Set reminder form */}
          <section
            aria-labelledby="set-reminder-heading"
            className="mb-8 overflow-hidden rounded-[24px] border border-white bg-white shadow-[0_18px_60px_-38px_rgba(27,30,70,0.3)]"
          >
            <div className="h-1.5 bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-300" />
            <form className="p-5 sm:p-7" onSubmit={handleAddReminder}>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  <CalendarIcon />
                </span>
                <div>
                  <h2
                    className="text-sm font-semibold text-slate-900"
                    id="set-reminder-heading"
                  >
                    Set a reminder
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Choose what to remember and when.
                  </p>
                </div>
              </div>

              {/* Reminder subject and date inputs */}
              <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_230px]">
                <label
                  className="text-xs font-medium text-slate-700"
                  htmlFor="reminder-subject"
                >
                  Subject
                  <input
                    className={`${inputClassName} mt-2`}
                    id="reminder-subject"
                    maxLength={100}
                    onChange={(event) => {
                      setSubject(event.target.value);
                      setMessage("");
                    }}
                    placeholder="e.g. Follow up with the recruiter"
                    required
                    value={subject}
                  />
                </label>
                <label
                  className="text-xs font-medium text-slate-700"
                  htmlFor="reminder-date"
                >
                  Reminder date
                  <input
                    className={`${inputClassName} mt-2`}
                    id="reminder-date"
                    onChange={(event) => {
                      setDate(event.target.value);
                      setMessage("");
                    }}
                    required
                    type="date"
                    value={date}
                  />
                </label>
              </div>

              {/* Form feedback and submit action */}
              <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p
                  aria-live="polite"
                  className="text-xs text-emerald-700"
                  role="status"
                >
                  {message}
                </p>
                <button
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-xs font-semibold text-white shadow-lg shadow-violet-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                  type="submit"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M10 4v12m-6-6h12"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                    />
                  </svg>
                  Set reminder
                </button>
              </div>
            </form>
          </section>

          {/* Reminder cards */}
          <section aria-labelledby="your-reminders-heading">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Your schedule
                </p>
                <h2
                  className="mt-1 text-lg font-semibold tracking-tight text-slate-900"
                  id="your-reminders-heading"
                >
                  Your reminders
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                {reminders.length} {reminders.length === 1 ? "reminder" : "reminders"}
              </p>
            </div>

            {reminders.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {reminders.map((reminder) => (
                  <ReminderCard
                    key={reminder.id}
                    onDelete={handleDeleteReminder}
                    reminder={reminder}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[22px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <CalendarIcon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-slate-800">
                  No reminders yet
                </h3>
                <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-400">
                  Add a reminder above to keep your next follow-up or career milestone on schedule.
                </p>
              </div>
            )}
          </section>

          {/* Local-only data notice */}
          <p className="mt-7 text-center text-[11px] text-slate-400">
            Reminders are kept in page state for this demo and are not saved to a server.
          </p>
        </div>
      </main>
    </div>
  );
}
