"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent, type MouseEvent } from "react";

type ButtonPosition = "center" | "left" | "right";

export default function RegisterPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [buttonPosition, setButtonPosition] = useState<ButtonPosition>("center");
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [formMessage, setFormMessage] = useState("");
  const[formData,setFormData]=useState({
    name:"",
    email:"",
    phone:"",
    date_of_birth:"",
    password:""
  })

  //Navigation
  const router=useRouter()

  const [loading,setLoading]=useState(false)

  // Keep the register action unavailable until both password entries match.
  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword;

  // Show the selected optional image name without uploading or storing the file.
  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    setSelectedImage(event.target.files?.[0] ?? null);
  }

  // Update password state and recenter the button when the new value completes a match.
  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
    const nextPassword = event.target.value;
    setPassword(nextPassword);
    setFormMessage("");

    if (nextPassword && nextPassword === confirmPassword) {
      setButtonPosition("center");
    }
  }

  // Keep the mismatch feedback and button position in sync with the confirmation field.
  function handleConfirmPasswordChange(event: ChangeEvent<HTMLInputElement>) {
    const nextConfirmPassword = event.target.value;
    setConfirmPassword(nextConfirmPassword);
    setFormMessage("");

    if (nextConfirmPassword && nextConfirmPassword === password) {
      setButtonPosition("center");
    }
  }

  // Move the button away from the pointer while passwords differ.
  function dodgeRegisterButton(event: MouseEvent<HTMLButtonElement>) {
    if (passwordsMatch) {
      return;
    }

    const bounds = event.currentTarget.parentElement?.getBoundingClientRect();
    if (!bounds) {
      return;
    }

    const pointerIsOnLeft = event.clientX < bounds.left + bounds.width / 2;
    setButtonPosition(pointerIsOnLeft ? "right" : "left");
    setFormMessage("Make both password entries match to continue.");
  }

  // Validate locally and provide demo feedback; no registration request is made.
  const handleSubmit=async(event: FormEvent<HTMLFormElement>)=> {
    event.preventDefault();

    if (!passwordsMatch) {
      setFormMessage("Your passwords do not match yet. Please check them and try again.");
      return;
    }

    const data=new FormData(event.currentTarget);

    if(selectedImage){
      data.set("profile_image",selectedImage)
    }

    console.log([...data.entries()]);
    

    try{
      setLoading(true)

      const response=await fetch("/api/auth/register",{
        method:"POST",
        body:data,
      })

      const result=await response.json()

      if(!response.ok){
        alert(result.message)
        return;
      }

      alert("Account Created Successfully")
      if(response.status==201){
        router.push('/login')
      }
      

    }catch(error){
      console.log(error);
      alert("Something went Wrong...")
    }finally{
      setLoading(false)
    }

  };

  const buttonPositionClass =
    buttonPosition === "center"
      ? "left-[14%]"
      : buttonPosition === "right"
        ? "left-[28%]"
        : "left-0";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090b18] px-4 py-7 text-slate-900 sm:px-8 sm:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-[-15rem] h-[34rem] w-[34rem] animate-pulse rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -right-36 h-[38rem] w-[38rem] rounded-full bg-cyan-400/10 blur-[130px]"
      />

      <div className="relative w-full max-w-[1240px]">
        <header className="mb-5 flex items-center justify-between px-1 text-white sm:mb-7">
          <Link href="/" aria-label="Careerly home" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-500 shadow-lg shadow-indigo-950/40">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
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
            <span className="text-[17px] font-semibold tracking-tight">
              Careerly<span className="text-violet-300">.</span>
            </span>
          </Link>
          <p className="hidden text-sm text-slate-400 sm:block">
            A clearer path to what&apos;s next.
          </p>
        </header>

        <section className="grid overflow-hidden rounded-[28px] bg-white shadow-[0_35px_100px_-35px_rgba(80,65,180,0.55)] lg:grid-cols-[0.88fr_1.12fr]">
          <div className="relative isolate flex flex-col overflow-hidden bg-gradient-to-br from-[#17142f] via-[#201c49] to-[#29265d] px-7 py-9 text-white sm:px-11 sm:py-11 lg:px-12 lg:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 top-24 -z-10 h-80 w-80 rounded-full border border-white/[0.07]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 top-36 -z-10 h-56 w-56 rounded-full border border-white/[0.08]"
            />

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
              Build a search that moves you
            </div>

            <div className="mt-7 max-w-[440px] sm:mt-9">
              <h1 className="text-[2.55rem] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-[3.2rem]">
                Your next chapter starts{" "}
                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
                  with a plan.
                </span>
              </h1>
              <p className="mt-4 max-w-[390px] text-sm leading-6 text-indigo-100/70 sm:text-[15px]">
                Give every application a place to land, every milestone a moment
                to celebrate, and your next move a little more momentum.
              </p>
            </div>

            <div className="relative mx-auto mt-9 w-full max-w-[430px] lg:mt-auto lg:pt-12">
              <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.07] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-14 h-40 w-40 animate-pulse rounded-full bg-violet-400/15 blur-3xl"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.13em] text-indigo-100/55">
                      YOUR CAREER, IN MOTION
                    </p>
                    <p className="mt-1.5 text-base font-semibold">One step at a time.</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 animate-bounce items-center justify-center rounded-xl bg-gradient-to-br from-violet-300/25 to-cyan-300/20 text-cyan-100">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                    >
                      <path
                        d="M12 3v18m0 0 7-7m-7 7-7-7"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <div className="relative mt-6 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#17152f]/35 px-3.5 py-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-300/15 text-violet-200">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-4 w-4"
                      >
                        <path
                          d="M7 3v3m10-3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v12H4V7a2 2 0 0 1 2-2Z"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs font-medium">Track every application</span>
                      <span className="mt-0.5 block text-[10px] text-indigo-100/50">
                        From saved to signed
                      </span>
                    </span>
                    <span className="h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_10px_rgba(165,243,252,0.6)]" />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#17152f]/35 px-3.5 py-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-300/10 text-emerald-200">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-4 w-4"
                      >
                        <path
                          d="m5 12.5 4.2 4.2L19 7"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs font-medium">Celebrate the small wins</span>
                      <span className="mt-0.5 block text-[10px] text-indigo-100/50">
                        Progress is progress
                      </span>
                    </span>
                    <span className="rounded-full bg-emerald-300/10 px-2 py-1 text-[9px] font-medium text-emerald-200">
                      You&apos;ve got this
                    </span>
                  </div>
                </div>

                <div className="relative mt-6 flex items-center gap-1.5">
                  <span className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-violet-300 to-cyan-200" />
                  <span className="h-1.5 flex-1 rounded-full bg-white/15" />
                  <span className="h-1.5 flex-1 rounded-full bg-white/15" />
                </div>
              </div>

              <div className="absolute -bottom-5 -right-2 h-10 w-40 rounded-full bg-cyan-300/20 blur-2xl" />
            </div>

            <p className="mt-8 text-xs text-indigo-100/45 lg:mt-9">
              A little progress, every day.
            </p>
          </div>

          <div className="px-7 py-9 sm:px-11 sm:py-11 lg:px-12 lg:py-12">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600">
                  Start your journey
                </p>
                <h2 className="mt-2 text-[1.8rem] font-semibold tracking-[-0.04em] text-slate-950 sm:text-[2rem]">
                  Create your account.
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  Your job search deserves a home of its own.
                </p>
              </div>
              <p className="pb-1 text-xs text-slate-400">
                <span className="text-violet-600">*</span> Required fields
              </p>
            </div>

            <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="full-name"
                    className="mb-1.5 block text-[12px] font-medium text-slate-700"
                  >
                    Full name <span className="text-violet-600">*</span>
                  </label>
                  <input
                    autoComplete="name"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70"
                    id="full-name"
                    name="name"
                    placeholder="Your name"
                    required
                    type="text"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-[12px] font-medium text-slate-700"
                  >
                    Email address <span className="text-violet-600">*</span>
                  </label>
                  <input
                    autoComplete="email"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-[12px] font-medium text-slate-700"
                  >
                    Phone number <span className="text-violet-600">*</span>
                  </label>
                  <input
                    autoComplete="tel"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70"
                    id="phone"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    required
                    type="tel"
                  />
                </div>

                <div>
                  <label
                    htmlFor="date-of-birth"
                    className="mb-1.5 block text-[12px] font-medium text-slate-700"
                  >
                    Date of birth <span className="text-violet-600">*</span>
                  </label>
                  <input
                    autoComplete="bday"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-600 outline-none transition hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70"
                    id="date-of-birth"
                    name="dateOfBirth"
                    required
                    type="date"
                  />
                </div>
              </div>

              {/* PROFILE IMAGE */}

              <div>
                <label
                  htmlFor="profile-image"
                  className="mb-1.5 block text-[12px] font-medium text-slate-700"
                >
                  Profile image <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <div className="flex min-h-11 items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3.5 py-2 transition hover:border-violet-300 hover:bg-violet-50/40 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-100/70">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[18px] w-[18px] shrink-0 text-violet-500"
                  >
                    <path
                      d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <input
                    accept="image/*"
                    className="min-w-0 flex-1 cursor-pointer text-xs text-slate-500 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-violet-100 file:px-3 file:py-2 file:text-[11px] file:font-semibold file:text-violet-700 hover:file:bg-violet-200"
                    id="profile-image"
                    name="profileImage"
                    onChange={handleImageChange}
                    type="file"
                  />
                </div>
                {selectedImage && (
                  <p className="mt-1.5 truncate text-[11px] text-slate-400">
                    Selected: {selectedImage.name}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block text-[12px] font-medium text-slate-700"
                  >
                    Password <span className="text-violet-600">*</span>
                  </label>
                  <input
                    autoComplete="new-password"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70"
                    id="password"
                    minLength={8}
                    name="password"
                    onChange={handlePasswordChange}
                    placeholder="At least 8 characters"
                    required
                    type="password"
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirm-password"
                    className="mb-1.5 block text-[12px] font-medium text-slate-700"
                  >
                    Confirm password <span className="text-violet-600">*</span>
                  </label>
                  <input
                    autoComplete="new-password"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/70"
                    id="confirm-password"
                    minLength={8}
                    name="confirmPassword"
                    onChange={handleConfirmPasswordChange}
                    placeholder="Enter it one more time"
                    required
                    type="password"
                  />
                  {confirmPassword && (
                    <p
                      aria-live="polite"
                      className={`mt-1.5 text-[11px] ${
                        passwordsMatch ? "text-emerald-600" : "text-rose-500"
                      }`}
                    >
                      {passwordsMatch
                        ? "Passwords match — you’re good to go."
                        : "Passwords don’t match yet."}
                    </p>
                  )}
                </div>
              </div>

              {formMessage && (
                <p
                  aria-live="polite"
                  className={`rounded-lg px-3.5 py-2.5 text-xs leading-5 ${
                    passwordsMatch
                      ? "border border-violet-100 bg-violet-50 text-violet-800"
                      : "border border-rose-100 bg-rose-50 text-rose-700"
                  }`}
                  role="status"
                >
                  {formMessage}
                </p>
              )}

              <div className="relative h-14 overflow-hidden pt-1">
                <button
                  aria-disabled={!passwordsMatch}
                  className={`absolute top-1 h-11 w-[72%] rounded-xl bg-gradient-to-r from-[#5b4be8] via-[#6655eb] to-[#754fe0] text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 active:translate-y-0 ${buttonPositionClass}`}
                  onMouseEnter={dodgeRegisterButton}
                  type="submit"
                >
                  Create account
                  <span aria-hidden="true" className="ml-2">
                    &rarr;
                  </span>
                </button>
              </div>
            </form>

            <p className="mt-5 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                className="font-semibold text-violet-700 underline-offset-4 transition hover:text-violet-900 hover:underline"
                href="/login"
              >
                Sign in
              </Link>
            </p>
            <p className="mt-5 text-center text-[10px] leading-5 text-slate-400">
              Your details stay in this demo form and are never sent anywhere.
            </p>
          </div>
        </section>

        <p className="mt-5 text-center text-[11px] text-slate-500">
          Thoughtfully tracking what comes next.
        </p>
      </div>
    </main>
  );
}
