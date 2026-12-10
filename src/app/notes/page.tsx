"use client";

import SideBar from "@/components/SideBar";
import { useMemo, useState, type FormEvent } from "react";

type Note = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  color: string;
};

type SortOrder = "newest" | "oldest" | "title-asc" | "title-desc";

const initialNotes: Note[] = [
  {
    id: 1,
    title: "Interview prep — Northstar",
    content:
      "Review the product design case study and prepare a few questions about the team’s research process. Remember to share the accessibility audit.",
    createdAt: "2026-12-09T14:30:00",
    color: "from-violet-500 to-indigo-500",
  },
  {
    id: 2,
    title: "Follow up with Maya",
    content:
      "Send a quick thank-you note after the portfolio review. Ask if there’s an updated timeline for the next round.",
    createdAt: "2026-12-07T10:15:00",
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: 3,
    title: "Portfolio improvements",
    content:
      "Add measurable outcomes to the checkout redesign. Tighten the intro, show early sketches, and include the mobile flow.",
    createdAt: "2026-12-04T16:45:00",
    color: "from-amber-400 to-orange-500",
  },
  {
    id: 4,
    title: "Salary research",
    content:
      "Compare the range for senior product design roles in the Bay Area. Write down a target range before the recruiter call.",
    createdAt: "2026-12-01T09:00:00",
    color: "from-emerald-400 to-teal-500",
  },
];

const fieldClassName =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70";

function formatNoteDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function NoteCard({ note }: { note: Note }) {
  return (
    <article className="group relative flex min-h-56 flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_-24px_rgba(25,33,65,0.35)] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_18px_42px_-26px_rgba(91,75,232,0.35)] sm:p-6">
      <div className={`mb-5 h-1 w-12 rounded-full bg-gradient-to-r ${note.color}`} />
      <h2 className="text-[15px] font-semibold leading-6 tracking-[-0.02em] text-slate-900">
        {note.title}
      </h2>
      <p className="mt-3 flex-1 whitespace-pre-wrap text-sm leading-6 text-slate-500">
        {note.content}
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">
          Note
        </span>
        <time
          className="text-xs font-medium text-slate-500"
          dateTime={note.createdAt}
        >
          {formatNoteDate(note.createdAt)}
        </time>
      </div>
    </article>
  );
}

export default function NotesPage() {
  const [notes, setNotes] = useState(initialNotes);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [message, setMessage] = useState("");

  // Filter and sort notes in the browser without making a backend request.
  const visibleNotes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filteredNotes = notes.filter((note) => {
      return (
        note.title.toLowerCase().includes(normalizedQuery) ||
        note.content.toLowerCase().includes(normalizedQuery)
      );
    });

    return [...filteredNotes].sort((first, second) => {
      if (sortOrder === "oldest") {
        return (
          new Date(first.createdAt).getTime() -
          new Date(second.createdAt).getTime()
        );
      }
      if (sortOrder === "title-asc") {
        return first.title.localeCompare(second.title);
      }
      if (sortOrder === "title-desc") {
        return second.title.localeCompare(first.title);
      }
      return (
        new Date(second.createdAt).getTime() -
        new Date(first.createdAt).getTime()
      );
    });
  }, [notes, query, sortOrder]);

  // Add a note to this page's in-memory state only.
  function handleAddNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    if (!trimmedTitle || !trimmedContent) return;

    const colors = [
      "from-violet-500 to-indigo-500",
      "from-cyan-500 to-blue-500",
      "from-amber-400 to-orange-500",
      "from-emerald-400 to-teal-500",
    ];

    setNotes((currentNotes) => [
      {
        id: Date.now(),
        title: trimmedTitle,
        content: trimmedContent,
        createdAt: new Date().toISOString(),
        color: colors[currentNotes.length % colors.length],
      },
      ...currentNotes,
    ]);
    setTitle("");
    setContent("");
    setMessage("Your note was added to this page.");
  }

  return (
    <div className="flex min-h-screen bg-[#f5f6fb]">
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

          {/* Notes page heading */}
          <header className="mb-7 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600">
                Your workspace
              </p>
              <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                Notes
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Keep interview prep, follow-ups, and ideas close at hand.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-[0_12px_35px_-25px_rgba(27,30,70,0.3)] backdrop-blur">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-sm font-semibold text-violet-700">
                {notes.length}
              </span>
              <span>
                <span className="block text-xs font-semibold text-slate-800">
                  {notes.length === 1 ? "Note saved" : "Notes saved"}
                </span>
                <span className="mt-0.5 block text-[10px] text-slate-400">
                  For your next opportunity
                </span>
              </span>
            </div>
          </header>

          {/* Add note section */}
          <section
            aria-labelledby="add-note-heading"
            className="mb-7 overflow-hidden rounded-[24px] border border-white bg-white shadow-[0_18px_60px_-38px_rgba(27,30,70,0.3)]"
          >
            <div className="h-1.5 bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-300" />
            <form className="p-5 sm:p-7" onSubmit={handleAddNote}>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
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
                <div>
                  <h2
                    className="text-sm font-semibold text-slate-900"
                    id="add-note-heading"
                  >
                    Add a note
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Capture a thought before it slips away.
                  </p>
                </div>
              </div>

              {/* New note title and content fields */}
              <div className="grid gap-4">
                <label className="text-xs font-medium text-slate-700" htmlFor="note-title">
                  Note title
                  <input
                    className={`${fieldClassName} mt-2`}
                    id="note-title"
                    maxLength={90}
                    onChange={(event) => {
                      setTitle(event.target.value);
                      setMessage("");
                    }}
                    placeholder="e.g. Questions for my next interview"
                    required
                    value={title}
                  />
                </label>
                <label className="text-xs font-medium text-slate-700" htmlFor="note-content">
                  Your note
                  <textarea
                    className={`${fieldClassName} mt-2 min-h-24 resize-y`}
                    id="note-content"
                    maxLength={1200}
                    onChange={(event) => {
                      setContent(event.target.value);
                      setMessage("");
                    }}
                    placeholder="Write down a reminder, an idea, or anything you want to keep handy..."
                    required
                    rows={3}
                    value={content}
                  />
                </label>
              </div>

              {/* Add note confirmation and action */}
              <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p aria-live="polite" className="text-xs text-emerald-700" role="status">
                  {message}
                </p>
                <button
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-xs font-semibold text-white shadow-lg shadow-violet-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                  type="submit"
                >
                  Add note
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
              </div>
            </form>
          </section>

          {/* Search, sort, and notes count controls */}
          <section aria-label="Find and sort notes" className="mb-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">Search notes</span>
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5" />
                  <path d="m13.2 13.2 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
                </svg>
                <input
                  className={`${fieldClassName} bg-white pl-10`}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search your notes..."
                  type="search"
                  value={query}
                />
              </label>
              <label className="relative sm:w-52">
                <span className="sr-only">Sort notes</span>
                <select
                  className={`${fieldClassName} appearance-none bg-white pr-10`}
                  onChange={(event) => setSortOrder(event.target.value as SortOrder)}
                  value={sortOrder}
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="title-asc">Title: A to Z</option>
                  <option value="title-desc">Title: Z to A</option>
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
              </label>
            </div>
          </section>

          {/* Notes cards */}
          <section aria-labelledby="your-notes-heading">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Your collection
                </p>
                <h2
                  className="mt-1 text-lg font-semibold tracking-tight text-slate-900"
                  id="your-notes-heading"
                >
                  Your notes
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                {visibleNotes.length} {visibleNotes.length === 1 ? "note" : "notes"}
                {query.trim() ? " found" : ""}
              </p>
            </div>

            {visibleNotes.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visibleNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))}
              </div>
            ) : (
              <div className="rounded-[22px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <svg
                    aria-hidden="true"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v5h5M9 13h6m-6 4h6"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </span>
                <h3 className="mt-4 text-sm font-semibold text-slate-800">
                  {query.trim() ? "No notes match your search" : "No notes yet"}
                </h3>
                <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-400">
                  {query.trim()
                    ? "Try another search term or clear your search to see all notes."
                    : "Use the form above to add your first note and keep a useful thought close."}
                </p>
              </div>
            )}
          </section>

          {/* Client-only data notice */}
          <p className="mt-7 text-center text-[11px] text-slate-400">
            Notes are kept in page state for this demo and are not saved to a server.
          </p>
        </div>
      </main>
    </div>
  );
}
