"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type SidebarIconName =
  | "dashboard"
  | "applications"
  | "add"
  | "interviews"
  | "reminders"
  | "resumes"
  | "analytics"
  | "notes"
  | "profile"
  | "settings"
  | "support";

type SidebarItem = {
  label: string;
  href: string;
  icon: SidebarIconName;
};

const menuGroups: { title: string; items: SidebarItem[] }[] = [
  {
    title: "Main menu",
    items: [
      { label: "Dashboard", href: "/user_dashboard", icon: "dashboard" },
      { label: "My Application", href: "/my-applications", icon: "applications" },
      { label: "Add Application", href: "/add-application", icon: "add" },
      { label: "Interviews", href: "/interviews", icon: "interviews" },
    ],
  },
  {
    title: "Management",
    items: [
      { label: "Reminders", href: "/reminders", icon: "reminders" },
      { label: "My Resumes", href: "/resumes", icon: "resumes" },
      { label: "Analytics", href: "/analytics", icon: "analytics" },
      { label: "Notes", href: "/notes", icon: "notes" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { label: "My Profile", href: "/my-profile", icon: "profile" },
      { label: "Settings", href: "/settings", icon: "settings" },
      { label: "Help & Support", href: "/help&support", icon: "support" },
    ],
  },
];

const iconPaths: Record<SidebarIconName, string> = {
  dashboard:
    "M3 3h7v7H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 14h7v7H3z",
  applications:
    "M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01",
  add: "M12 5v14M5 12h14",
  interviews:
    "M7 3v3m10-3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v12H4V7a2 2 0 0 1 2-2Z",
  reminders:
    "M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4",
  resumes:
    "M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v5h5M9 13h6m-6 4h6",
  analytics:
    "M4 19V5m0 14h17M8 15l4-4 3 2 6-7",
  notes:
    "M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5",
  profile:
    "M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  settings:
    "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0-6v2m0 15v2m9-9h-2M5 12H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64",
  support:
    "M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3m.1 4h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
};

function SidebarIcon({
  name,
  className,
}: {
  name: SidebarIconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d={iconPaths[name]}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function SideBar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      aria-label="Job tracker sidebar"
      className={`sticky top-0 flex h-screen shrink-0 self-start flex-col overflow-hidden border-r border-white/[0.07] bg-[#111225] text-slate-200 shadow-2xl shadow-slate-950/20 transition-[width] duration-300 ease-in-out ${
        isCollapsed ? "w-[84px]" : "w-[280px]"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-[90px]"
      />

      <div
        className={`relative flex h-[82px] shrink-0 items-center justify-between border-b border-white/[0.07] ${
          isCollapsed ? "px-2" : "px-5"
        }`}
      >
        <Link
          aria-label="Northstar dashboard"
          className="flex min-w-0 items-center gap-3"
          href="/user_dashboard"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-500 shadow-lg shadow-indigo-950/50">
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 2.8 14.15 9.85 21.2 12l-7.05 2.15L12 21.2l-2.15-7.05L2.8 12l7.05-2.15L12 2.8Z"
                fill="currentColor"
              />
              <path
                d="m19.1 3.2.65 2.05 2.05.65-2.05.65-.65 2.05-.65-2.05-2.05-.65 2.05-.65.65-2.05Z"
                fill="currentColor"
                opacity=".65"
              />
            </svg>
          </span>
          {!isCollapsed && (
            <span className="min-w-0 transition-opacity duration-200">
              <span className="block truncate text-[15px] font-semibold tracking-tight text-white">
                northstar<span className="text-violet-300">.</span>
              </span>
              <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.17em] text-slate-500">
                Career workspace
              </span>
            </span>
          )}
        </Link>

        <button
          aria-controls="job-tracker-navigation"
          aria-expanded={!isCollapsed}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`absolute top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-slate-400 transition-all duration-200 hover:border-violet-300/30 hover:bg-violet-400/10 hover:text-violet-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
            isCollapsed ? "right-1" : "right-4"
          }`}
          onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          type="button"
        >
          <svg
            aria-hidden="true"
            className={`h-4 w-4 transition-transform duration-300 ${
              isCollapsed ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="m14.5 5-7 7 7 7"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>
      </div>

      <nav
        aria-label="Main navigation"
        className="relative flex-1 space-y-7 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-3 py-6"
        id="job-tracker-navigation"
      >
        {menuGroups.map((group) => (
          <section aria-label={group.title} className="space-y-2" key={group.title}>
            <h2
              className={`px-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500 ${
                isCollapsed ? "sr-only" : "mb-3"
              }`}
            >
              {group.title}
            </h2>
            {group.items.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative flex h-11 items-center gap-3 overflow-hidden rounded-xl px-3 text-[13px] transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-violet-500/20 to-indigo-500/10 font-medium text-white shadow-inner shadow-violet-300/[0.03]"
                      : "text-slate-400 hover:translate-x-0.5 hover:bg-white/[0.05] hover:text-slate-100"
                  } ${isCollapsed ? "justify-center px-0" : ""}`}
                  href={item.href}
                  key={item.href}
                  title={isCollapsed ? item.label : undefined}
                >
                  {isActive && (
                    <span className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-violet-300 to-cyan-200 shadow-[0_0_12px_rgba(196,181,253,0.65)]" />
                  )}
                  <SidebarIcon
                    className={`h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? "text-violet-200" : ""
                    }`}
                    name={item.icon}
                  />
                  {!isCollapsed && (
                    <span className="transition-opacity duration-200">
                      {item.label}
                    </span>
                  )}
                  {item.label === "Reminders" && !isCollapsed && (
                    <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-400/15 px-1.5 text-[10px] font-semibold text-rose-200">
                      3
                    </span>
                  )}
                </Link>
              );
            })}
          </section>
        ))}
      </nav>

      <div className="relative shrink-0 border-t border-white/[0.07] p-3">
        {!isCollapsed ? (
          <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-3.5 transition-colors duration-200 hover:border-violet-300/20">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-200 to-violet-300 text-xs font-bold text-indigo-950 ring-2 ring-white/10">
                A
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-slate-100">
                  Your career, in focus
                </span>
                <span className="mt-1 block truncate text-[10px] text-slate-500">
                  Keep your next step close
                </span>
              </span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.7)]" />
            </div>
          </div>
        ) : (
          <div
            aria-label="Your career, in focus"
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-200 to-violet-300 text-xs font-bold text-indigo-950 ring-2 ring-white/10"
            title="Your career, in focus"
          >
            A
          </div>
        )}
      </div>
    </aside>
  );
}
