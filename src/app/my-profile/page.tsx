"use client";

import SideBar from "@/components/SideBar";
import Image from "next/image";
import { ChangeEvent, FormEvent, useCallback, useEffect, useState } from "react";

type Profile = {
  fullName: string;
  phone: string;
  dateOfBirth: string;
  profileImage: string;
  qualification: string;
  industry: string;
  experience: string;
  backlogs: string;
};

const initialProfile: Profile = {
  fullName: "Jordan Lee",
  phone: "+1 (415) 555-0138",
  dateOfBirth: "1998-06-14",
  profileImage: "",
  qualification: "B.Tech, Computer Science",
  industry: "Software & Technology",
  experience: "2 years",
  backlogs: "0",
};

const inputClassName =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100";

function ProfileIcon({ name }: { name: "phone" | "calendar" | "cap" | "briefcase" | "clock" | "check" }) {
  const paths = {
    phone: "M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3c0 1-1 2-3 2C9 20 4 15 3 7c0-2 1-3 2-3Z",
    calendar: "M7 3v3m10-3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v12H4V7a2 2 0 0 1 2-2Z",
    cap: "m2 10 10-5 10 5-10 5-10-5Zm4 2.5V17c3.5 2.5 8.5 2.5 12 0v-4.5M22 10v6",
    briefcase: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-14 0h20v14H2V6Zm0 6h20m-13 0v2h6v-2",
    clock: "M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    check: "m5 12 4 4L19 6",
  };

  return (
    <svg aria-hidden="true" className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24">
      <path
        d={paths[name]}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function DetailCard({
  icon,
  label,
  value,
  delay,
}: {
  icon: "phone" | "calendar" | "cap" | "briefcase" | "clock" | "check";
  label: string;
  value: string;
  delay: string;
}) {
  return (
    <div
      className="group rounded-2xl border border-slate-100 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-violet-100 hover:shadow-[0_12px_28px_-20px_rgba(91,75,232,0.3)] sm:p-5"
      style={{ animation: `profile-fade-up 600ms ${delay} both` }}
    >
      <div className="flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-colors group-hover:bg-violet-100">
          <ProfileIcon name={icon} />
        </span>
        <div className="min-w-0 pt-0.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">
            {label}
          </p>
          <p className="mt-1.5 break-words text-sm font-semibold leading-5 text-slate-800">
            {value || "Not added yet"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MyProfilePage() {
  const [profile, setProfile] = useState(initialProfile);
  const [draft, setDraft] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const closeEditor = useCallback(() => {
    setIsEditing(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
  }, []);

  useEffect(() => {
    if (!isEditing) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeEditor();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [closeEditor, isEditing]);

  const openEditor = () => {
    setDraft(profile);
    setSaved(false);
    setPasswordError("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setIsEditing(true);
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const imageData = reader.result;
      if (typeof imageData === "string") {
        setDraft((current) => ({ ...current, profileImage: imageData }));
      }
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if ((currentPassword || newPassword || confirmPassword) && !currentPassword) {
      setPasswordError("Enter your current password to continue.");
      return;
    }
    if ((currentPassword || newPassword || confirmPassword) && !newPassword) {
      setPasswordError("Enter a new password to continue.");
      return;
    }
    if (newPassword && newPassword !== confirmPassword) {
      setPasswordError("Your new password and confirmation do not match.");
      return;
    }

    setProfile(draft);
    setPasswordError("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setSaved(true);
    setIsEditing(false);
  };

  const fullName = profile.fullName.trim() || "Your name";
  const initials = fullName
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex min-h-screen bg-[#f5f6fb]">
      <div className="hidden shrink-0 md:block">
        <SideBar />
      </div>

      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1180px] px-5 py-7 sm:px-8 sm:py-9 lg:px-11 lg:py-11">
          <div className="mb-8 flex items-center justify-between md:hidden">
            <span className="text-base font-semibold tracking-tight text-slate-900">
              northstar<span className="text-violet-600">.</span>
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-500">
              Career workspace
            </span>
          </div>

          <header
            className="mb-7 flex flex-wrap items-end justify-between gap-5"
            style={{ animation: "profile-fade-up 550ms both" }}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600">
                Account
              </p>
              <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                My profile
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Your details, all in one place. Keep your profile ready for what&apos;s next.
              </p>
            </div>
            <button
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-violet-600/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              onClick={openEditor}
              type="button"
            >
              <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 20 20">
                <path d="m12.5 4.2 3.3 3.3M3.5 16.5l3.4-.7L16 6.7a1.8 1.8 0 0 0-2.6-2.6L4.3 13.2l-.8 3.3Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
              Edit profile
            </button>
          </header>

          {saved && (
            <div
              className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
              role="status"
            >
              <span className="text-emerald-600"><ProfileIcon name="check" /></span>
              Profile updated for this session.
            </div>
          )}

          <section
            aria-label="Profile overview"
            className="relative mb-6 overflow-hidden rounded-[26px] border border-white bg-white shadow-[0_12px_42px_-28px_rgba(27,30,70,0.28)]"
            style={{ animation: "profile-fade-up 650ms 80ms both" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-violet-100/80 blur-[75px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-36 left-1/3 h-64 w-64 rounded-full bg-cyan-100/70 blur-[80px]"
            />
            <div className="relative flex flex-col gap-6 px-6 py-7 sm:flex-row sm:items-center sm:px-9 sm:py-9">
              <div className="relative w-fit">
                {profile.profileImage ? (
                  // Profile image preview: uploaded image or initials fallback.
                  <Image
                    alt={`${fullName}'s profile`}
                    className="h-24 w-24 rounded-[27px] object-cover shadow-lg shadow-violet-950/15 ring-4 ring-white sm:h-28 sm:w-28"
                    height={112}
                    src={profile.profileImage}
                    unoptimized
                    width={112}
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-[27px] bg-gradient-to-br from-violet-400 via-indigo-500 to-cyan-400 text-3xl font-semibold tracking-tight text-white shadow-lg shadow-violet-950/15 ring-4 ring-white sm:h-28 sm:w-28">
                    {initials}
                  </div>
                )}
                <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-[3px] border-white bg-emerald-400" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-[1.8rem]">
                    {fullName}
                  </h2>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-emerald-700">
                    Profile active
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-500">
                  {profile.qualification || "Add your qualification"}
                  {profile.industry ? ` · ${profile.industry}` : ""}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-medium text-slate-600">
                    <span className="text-violet-500"><ProfileIcon name="phone" /></span>
                    {profile.phone || "Phone not added"}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-medium text-slate-600">
                    <span className="text-violet-500"><ProfileIcon name="calendar" /></span>
                    {profile.dateOfBirth
                      ? new Date(`${profile.dateOfBirth}T00:00:00`).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "Date of birth not added"}
                  </span>
                </div>
              </div>
              <div className="hidden shrink-0 text-right sm:block">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                  Your next step
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-800">Keep your details current</p>
                <p className="mt-1 text-xs text-slate-400">Make every opportunity count.</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="personal-details-heading">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Personal information
                </p>
                <h2
                  className="mt-1 text-lg font-semibold tracking-tight text-slate-900"
                  id="personal-details-heading"
                >
                  Profile details
                </h2>
              </div>
              <p className="text-xs text-slate-400">Only you can see these details.</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <DetailCard delay="120ms" icon="phone" label="Phone number" value={profile.phone} />
              <DetailCard
                delay="180ms"
                icon="calendar"
                label="Date of birth"
                value={
                  profile.dateOfBirth
                    ? new Date(`${profile.dateOfBirth}T00:00:00`).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })
                    : ""
                }
              />
              <DetailCard delay="240ms" icon="cap" label="Qualification" value={profile.qualification} />
              <DetailCard delay="300ms" icon="briefcase" label="Industry" value={profile.industry} />
              <DetailCard delay="360ms" icon="clock" label="Experience" value={profile.experience} />
              <DetailCard delay="420ms" icon="check" label="Backlogs" value={profile.backlogs} />
            </div>
          </section>

          <p className="mt-6 text-center text-[11px] text-slate-400">
            Your profile preview is stored only in this page and is not sent to a server.
          </p>
        </div>
      </main>

      {/* Profile editor modal: all edits stay in local component state; there is no backend request. */}
      {isEditing && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-0 backdrop-blur-[3px] sm:items-center sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeEditor();
          }}
        >
          <section
            aria-labelledby="edit-profile-heading"
            aria-modal="true"
            className="max-h-[94vh] w-full max-w-2xl overflow-hidden rounded-t-[26px] bg-white shadow-[0_30px_90px_-25px_rgba(15,23,42,0.45)] sm:rounded-[26px]"
            role="dialog"
            style={{ animation: "profile-modal-in 280ms cubic-bezier(0.2, 0.8, 0.2, 1) both" }}
          >
            <div className="flex items-start justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-600">
                  Make it yours
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-950" id="edit-profile-heading">
                  Edit profile
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Update your personal and career details.
                </p>
              </div>
              <button
                aria-label="Close edit profile dialog"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-violet-500"
                onClick={closeEditor}
                type="button"
              >
                <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 20 20">
                  <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
                </svg>
              </button>
            </div>

            <form className="max-h-[calc(94vh-82px)] overflow-y-auto" onSubmit={saveProfile}>
              <div className="grid gap-x-4 gap-y-4 px-5 py-5 sm:grid-cols-2 sm:px-7">
                {/* Input fields: each comment identifies the corresponding editable profile value. */}
                <label className="text-xs font-semibold text-slate-600 sm:col-span-2">
                  {/* Input: Full name */}
                  Full name
                  <input
                    autoComplete="name"
                    className={inputClassName}
                    onChange={(event) => setDraft({ ...draft, fullName: event.target.value })}
                    placeholder="Your full name"
                    required
                    value={draft.fullName}
                  />
                </label>

                <label className="text-xs font-semibold text-slate-600">
                  {/* Input: Phone */}
                  Phone number
                  <input
                    autoComplete="tel"
                    className={inputClassName}
                    onChange={(event) => setDraft({ ...draft, phone: event.target.value })}
                    placeholder="+1 (555) 000-0000"
                    type="tel"
                    value={draft.phone}
                  />
                </label>

                <label className="text-xs font-semibold text-slate-600">
                  {/* Input: Date of birth */}
                  Date of birth
                  <input
                    className={inputClassName}
                    onChange={(event) => setDraft({ ...draft, dateOfBirth: event.target.value })}
                    type="date"
                    value={draft.dateOfBirth}
                  />
                </label>

                <label className="text-xs font-semibold text-slate-600 sm:col-span-2">
                  {/* Input: Profile image */}
                  Profile image
                  <span className="mt-2 flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-violet-100 text-sm font-semibold text-violet-700">
                      {draft.profileImage ? (
                        <Image
                          alt=""
                          className="h-full w-full object-cover"
                          height={44}
                          src={draft.profileImage}
                          unoptimized
                          width={44}
                        />
                      ) : (
                        initials
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-slate-700">Choose a photo</span>
                      <span className="mt-1 block text-[10px] font-normal text-slate-400">PNG, JPG or WebP</span>
                    </span>
                    <input
                      accept="image/*"
                      className="max-w-[155px] text-[10px] font-medium text-slate-500 file:mr-2 file:rounded-lg file:border-0 file:bg-violet-100 file:px-2.5 file:py-2 file:text-[10px] file:font-semibold file:text-violet-700 hover:file:bg-violet-200"
                      onChange={handleImageChange}
                      type="file"
                    />
                  </span>
                </label>

                <label className="text-xs font-semibold text-slate-600">
                  {/* Input: Qualification */}
                  Qualification
                  <input
                    className={inputClassName}
                    onChange={(event) => setDraft({ ...draft, qualification: event.target.value })}
                    placeholder="e.g. B.Tech, Computer Science"
                    value={draft.qualification}
                  />
                </label>

                <label className="text-xs font-semibold text-slate-600">
                  {/* Input: Industry */}
                  Industry
                  <input
                    className={inputClassName}
                    onChange={(event) => setDraft({ ...draft, industry: event.target.value })}
                    placeholder="e.g. Software & Technology"
                    value={draft.industry}
                  />
                </label>

                <label className="text-xs font-semibold text-slate-600">
                  {/* Input: Experience (optional) */}
                  Experience <span className="font-normal text-slate-400">(optional)</span>
                  <input
                    className={inputClassName}
                    onChange={(event) => setDraft({ ...draft, experience: event.target.value })}
                    placeholder="e.g. 2 years"
                    value={draft.experience}
                  />
                </label>

                <label className="text-xs font-semibold text-slate-600">
                  {/* Input: Backlogs (optional) */}
                  Backlogs <span className="font-normal text-slate-400">(optional)</span>
                  <input
                    className={inputClassName}
                    min="0"
                    onChange={(event) => setDraft({ ...draft, backlogs: event.target.value })}
                    placeholder="e.g. 0"
                    type="number"
                    value={draft.backlogs}
                  />
                </label>
              </div>

              <div className="mx-5 mb-5 rounded-2xl border border-violet-100 bg-violet-50/60 p-4 sm:mx-7">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-violet-600 shadow-sm">
                    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 20 20">
                      <path d="M6 8V6a4 4 0 1 1 8 0v2m-9 0h10a1 1 0 0 1 1 1v8H4V9a1 1 0 0 1 1-1Zm5 4v2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-slate-800">Change password</h3>
                    <p className="mt-1 text-[11px] leading-5 text-slate-500">
                      Password fields are a front-end preview only; no password is submitted or changed.
                    </p>
                    {/* Input fields: password values are transient and are never saved to the profile. */}
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <label className="text-[11px] font-semibold text-slate-600 sm:col-span-2">
                        {/* Input: Current password */}
                        Current password
                        <input
                          autoComplete="current-password"
                          className={inputClassName}
                          onChange={(event) => setCurrentPassword(event.target.value)}
                          placeholder="Enter current password"
                          type="password"
                          value={currentPassword}
                        />
                      </label>
                      <label className="text-[11px] font-semibold text-slate-600">
                        {/* Input: New password */}
                        New password
                        <input
                          autoComplete="new-password"
                          className={inputClassName}
                          onChange={(event) => setNewPassword(event.target.value)}
                          placeholder="Enter new password"
                          type="password"
                          value={newPassword}
                        />
                      </label>
                      <label className="text-[11px] font-semibold text-slate-600">
                        {/* Input: Confirm new password */}
                        Confirm new password
                        <input
                          autoComplete="new-password"
                          className={inputClassName}
                          onChange={(event) => setConfirmPassword(event.target.value)}
                          placeholder="Confirm new password"
                          type="password"
                          value={confirmPassword}
                        />
                      </label>
                    </div>
                    {passwordError && (
                      <p className="mt-2 text-xs font-medium text-rose-600" role="alert">
                        {passwordError}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 mb-5 flex flex-col-reverse gap-2 border-t border-slate-100 bg-white/95 px-5 py-4 backdrop-blur sm:flex-row sm:justify-end sm:px-7">
                <button
                  className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-violet-500"
                  onClick={closeEditor}
                  type="button"
                >
                  Cancel
                </button>
                <button
                  className="h-10 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                  type="submit"
                >
                  Save changes
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
