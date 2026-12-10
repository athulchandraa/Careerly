"use client";

import SideBar from "@/components/SideBar";
import {
  useAppPreferences,
  type FontPreference,
  type FontSizePreference,
  type ThemePreference,
} from "@/components/AppPreferences";
import { useState } from "react";

const themeOptions: {
  value: ThemePreference;
  title: string;
  description: string;
  previewClass: string;
}[] = [
  {
    value: "light",
    title: "Light",
    description: "A bright, clear workspace",
    previewClass: "bg-white border-slate-200",
  },
  {
    value: "dark",
    title: "Dark",
    description: "Easy on the eyes in low light",
    previewClass: "bg-[#171b2e] border-slate-700",
  },
];

const fontOptions: {
  value: FontPreference;
  title: string;
  description: string;
  sample: string;
}[] = [
  {
    value: "sans",
    title: "Geist Sans",
    description: "Clean and modern",
    sample: "Aa",
  },
  {
    value: "serif",
    title: "Serif",
    description: "Classic and editorial",
    sample: "Aa",
  },
  {
    value: "mono",
    title: "Geist Mono",
    description: "Structured and technical",
    sample: "Aa",
  },
];

const fontSizeOptions: {
  value: FontSizePreference;
  title: string;
  sample: string;
}[] = [
  { value: "small", title: "Small", sample: "Aa" },
  { value: "medium", title: "Medium", sample: "Aa" },
  { value: "large", title: "Large", sample: "Aa" },
];

export default function SettingsPage() {
  const { theme, font, fontSize, setTheme, setFont, setFontSize, storageNotice } =
    useAppPreferences();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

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

          {/* Settings page heading */}
          <header className="mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600">
              Preferences
            </p>
            <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
              Settings
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Make your workspace feel right. Appearance settings apply throughout the application.
            </p>
          </header>

          {storageNotice && (
            <p
              className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900"
              role="status"
            >
              {storageNotice}
            </p>
          )}

          <div className="space-y-5">
            {/* Theme selection */}
            <section
              aria-labelledby="theme-heading"
              className="rounded-[24px] border border-white bg-white p-5 shadow-[0_12px_42px_-28px_rgba(27,30,70,0.28)] sm:p-7"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.6 8.6 0 1 0 12 12Z"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                    />
                  </svg>
                </span>
                <div>
                  <h2
                    className="text-sm font-semibold text-slate-900"
                    id="theme-heading"
                  >
                    Appearance
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Choose a light or dark theme for every page.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {themeOptions.map((option) => {
                  const isSelected = theme === option.value;
                  return (
                    <button
                      aria-pressed={isSelected}
                      className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                        isSelected
                          ? "border-violet-400 bg-violet-50/50 ring-2 ring-violet-100"
                          : "border-slate-200 hover:border-violet-200 hover:bg-slate-50"
                      }`}
                      key={option.value}
                      onClick={() => setTheme(option.value)}
                      type="button"
                    >
                      <span
                        aria-hidden="true"
                        className={`relative h-12 w-[72px] shrink-0 overflow-hidden rounded-lg border ${option.previewClass}`}
                        data-theme-preview={option.value}
                      >
                        <span
                          className={`absolute left-2 top-2 h-2 w-8 rounded ${
                            option.value === "light"
                              ? "bg-slate-200"
                              : "bg-slate-600"
                          }`}
                        />
                        <span
                          className={`absolute bottom-2 left-2 h-4 w-4 rounded ${
                            option.value === "light"
                              ? "bg-violet-200"
                              : "bg-violet-500"
                          }`}
                        />
                        <span
                          className={`absolute bottom-2 right-2 h-4 w-9 rounded ${
                            option.value === "light"
                              ? "bg-slate-100"
                              : "bg-slate-700"
                          }`}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-slate-800">
                          {option.title}
                        </span>
                        <span className="mt-1 block text-xs text-slate-500">
                          {option.description}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-violet-600 bg-violet-600 text-white"
                            : "border-slate-300 text-transparent"
                        }`}
                      >
                        <svg
                          className="h-3 w-3"
                          fill="none"
                          viewBox="0 0 16 16"
                        >
                          <path
                            d="m3.5 8 3 3 6-6"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.7"
                          />
                        </svg>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Font family selection */}
            <section
              aria-labelledby="font-heading"
              className="rounded-[24px] border border-white bg-white p-5 shadow-[0_12px_42px_-28px_rgba(27,30,70,0.28)] sm:p-7"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <span aria-hidden="true" className="text-lg font-semibold">
                    Aa
                  </span>
                </span>
                <div>
                  <h2
                    className="text-sm font-semibold text-slate-900"
                    id="font-heading"
                  >
                    Font family
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Pick a type style for text across the application.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {fontOptions.map((option) => {
                  const isSelected = font === option.value;
                  return (
                    <button
                      aria-pressed={isSelected}
                      className={`rounded-2xl border p-4 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                        isSelected
                          ? "border-violet-400 bg-violet-50/50 ring-2 ring-violet-100"
                          : "border-slate-200 hover:border-violet-200 hover:bg-slate-50"
                      }`}
                      key={option.value}
                      onClick={() => setFont(option.value)}
                      type="button"
                    >
                      <span
                        aria-hidden="true"
                        className={`block text-2xl font-semibold tracking-tight text-slate-800 ${
                          option.value === "serif"
                            ? "font-serif"
                            : option.value === "mono"
                              ? "font-mono"
                              : "font-sans"
                        }`}
                      >
                        {option.sample}
                      </span>
                      <span className="mt-3 block text-xs font-semibold text-slate-800">
                        {option.title}
                      </span>
                      <span className="mt-1 block text-[11px] text-slate-500">
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Global font size selection */}
            <section
              aria-labelledby="font-size-heading"
              className="rounded-[24px] border border-white bg-white p-5 shadow-[0_12px_42px_-28px_rgba(27,30,70,0.28)] sm:p-7"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M4 7V4h16v3M9 20h6m-3-16v16"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                    />
                  </svg>
                </span>
                <div>
                  <h2
                    className="text-sm font-semibold text-slate-900"
                    id="font-size-heading"
                  >
                    Font size
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Adjust the base text size across the application.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {fontSizeOptions.map((option) => {
                  const isSelected = fontSize === option.value;
                  return (
                    <button
                      aria-pressed={isSelected}
                      className={`flex min-h-[76px] items-center justify-between gap-2 rounded-2xl border px-4 py-3 transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                        isSelected
                          ? "border-violet-400 bg-violet-50/50 ring-2 ring-violet-100"
                          : "border-slate-200 hover:border-violet-200 hover:bg-slate-50"
                      }`}
                      key={option.value}
                      onClick={() => setFontSize(option.value)}
                      type="button"
                    >
                      <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                        {option.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`font-semibold text-violet-600 ${
                          option.value === "small"
                            ? "text-sm"
                            : option.value === "large"
                              ? "text-2xl"
                              : "text-lg"
                        }`}
                      >
                        {option.sample}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Account deletion action */}
            <section className="rounded-[24px] border border-rose-200 bg-white p-5 shadow-[0_12px_42px_-28px_rgba(27,30,70,0.2)] sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-rose-600">
                  Danger zone
                </p>
                <h2 className="mt-1 text-sm font-semibold text-slate-900">
                  Delete my account
                </h2>
                <p className="mt-1 max-w-xl text-xs leading-5 text-slate-500">
                  Account deletion is not connected in this demo. Opening this option will not remove your account or data.
                </p>
              </div>
              <button
                className="mt-4 inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 text-xs font-semibold text-rose-700 transition hover:border-rose-300 hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 sm:mt-0"
                onClick={() => setIsDeleteDialogOpen(true)}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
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
                Delete my account
              </button>
            </section>
          </div>

          {/* Preferences persistence note */}
          <p className="mt-6 text-center text-[11px] text-slate-400">
            Your appearance preferences are saved in this browser only.
          </p>
        </div>
      </main>

      {/* Account deletion confirmation dialog; this demo intentionally performs no deletion. */}
      {isDeleteDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-5 backdrop-blur-[3px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsDeleteDialogOpen(false);
            }
          }}
        >
          <section
            aria-labelledby="delete-account-heading"
            aria-modal="true"
            className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-[0_30px_90px_-25px_rgba(15,23,42,0.45)]"
            role="dialog"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  d="M10 6v4m0 3h.01M8.3 3.8 1.9 15a1.5 1.5 0 0 0 1.3 2.2h13.6a1.5 1.5 0 0 0 1.3-2.2L11.7 3.8a2 2 0 0 0-3.4 0Z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </span>
            <h2
              className="mt-4 text-lg font-semibold tracking-tight text-slate-900"
              id="delete-account-heading"
            >
              Account deletion unavailable
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              This page has no account service connected, so your account and data have not been deleted. No action will be taken.
            </p>
            <button
              className="mt-5 h-10 w-full rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
              onClick={() => setIsDeleteDialogOpen(false)}
              type="button"
            >
              Close
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
