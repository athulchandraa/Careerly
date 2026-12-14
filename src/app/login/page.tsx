"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [loginData,setLoginData]=useState({
    email:"",password:""
  })

  const router=useRouter()

  // Keep this demo sign-in local; submitting never contacts an authentication service.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleLoginBtn()
  }


  //handlling Login Btn
  const handleLoginBtn=async()=>{
    const response = await fetch("/api/auth/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    email:loginData.email,
    password:loginData.password
  })
});

const result = await response.json();

if (!response.ok) {
  alert(result.message);
  return;
}

alert("Login successful!");

console.log(result);
router.push("/user_dashboard");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090b18] px-4 py-8 text-slate-900 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-[-15rem] h-[34rem] w-[34rem] rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -right-36 h-[38rem] w-[38rem] rounded-full bg-cyan-400/10 blur-[130px]"
      />

      <div className="relative w-full max-w-[1180px]">
        <div className="mb-5 flex items-center justify-between px-1 text-white sm:mb-7">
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
            Your next chapter, in focus.
          </p>
        </div>

        <section className="grid overflow-hidden rounded-[28px] bg-white shadow-[0_35px_100px_-35px_rgba(80,65,180,0.55)] lg:min-h-[690px] lg:grid-cols-[1.03fr_0.97fr]">
          <div className="relative isolate flex flex-col overflow-hidden bg-gradient-to-br from-[#17142f] via-[#201c49] to-[#29265d] px-7 py-8 text-white sm:px-11 sm:py-10 lg:px-14 lg:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 top-24 -z-10 h-80 w-80 rounded-full border border-white/[0.07]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 top-36 -z-10 h-56 w-56 rounded-full border border-white/[0.08]"
            />

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
              Your search, with a north star
            </div>

            <div className="mt-7 max-w-[480px] sm:mt-9">
              <h1 className="text-[2.55rem] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-[3.2rem]">
                Make your next move{" "}
                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
                  the right one.
                </span>
              </h1>
              <p className="mt-4 max-w-[390px] text-sm leading-6 text-indigo-100/70 sm:text-[15px]">
                Keep every opportunity moving forward. A calmer, clearer way to
                navigate the job search you deserve.
              </p>
            </div>

            <div className="relative mx-auto mt-8 w-full max-w-[470px] sm:mt-10 lg:mt-auto lg:pt-12">
              <div className="relative z-10 mb-3 ml-auto flex w-fit -rotate-1 items-center gap-3 rounded-2xl border border-white/10 bg-[#29264f]/90 px-4 py-3 shadow-xl shadow-black/20 backdrop-blur-md">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-300/15 text-emerald-200">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                  >
                    <path
                      d="M5 12.5 9.2 17 19 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  <span className="block text-xs font-semibold">Interview booked</span>
                  <span className="mt-0.5 block text-[10px] text-indigo-200/60">
                    One step closer
                  </span>
                </span>
              </div>

              <div className="rounded-[22px] border border-white/10 bg-white/[0.08] p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-medium text-indigo-100/55">
                      YOUR MOMENTUM
                    </p>
                    <p className="mt-1 text-sm font-semibold">The search is taking shape</p>
                  </div>
                  <span className="rounded-lg bg-emerald-300/10 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                    +18%
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-white/[0.07] bg-[#17152f]/35 p-3">
                    <p className="text-[10px] text-indigo-100/55">Applied</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight">12</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-[#17152f]/35 p-3">
                    <p className="text-[10px] text-indigo-100/55">In progress</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight">08</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-[#17152f]/35 p-3">
                    <p className="text-[10px] text-indigo-100/55">Interviews</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight">03</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#17152f]/35 px-3 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-300/20 to-violet-300/20 text-xs font-bold text-cyan-100">
                    S
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-medium">
                      Senior Product Designer
                    </span>
                    <span className="mt-1 block text-[10px] text-indigo-100/55">
                      Studio North · Interview
                    </span>
                  </span>
                  <span className="rounded-full bg-violet-300/15 px-2 py-1 text-[9px] font-medium text-violet-200">
                    Tomorrow
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-4 right-7 h-8 w-32 rounded-full bg-violet-400/30 blur-2xl" />
            </div>

            <p className="mt-8 text-xs text-indigo-100/45 lg:mt-9">
              A little progress, every day.
            </p>
          </div>

          <div className="flex flex-col justify-center px-7 py-9 sm:px-12 sm:py-12 lg:px-[4.25rem]">
            <div className="mb-8 flex items-center justify-between lg:hidden">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-violet-600">
                Welcome back
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>

            <div className="hidden lg:block">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600">
                Welcome back
              </p>
              <h2 className="mt-3 text-[2rem] font-semibold tracking-[-0.04em] text-slate-950">
                Pick up where
                <br />
                you left off.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Your next opportunity is waiting.
              </p>
            </div>

            <h2 className="text-[1.8rem] font-semibold tracking-[-0.04em] text-slate-950 lg:hidden">
              Pick up where you left off.
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 lg:hidden">
              Your next opportunity is waiting.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[13px] font-medium text-slate-700"
                >
                  Email address
                </label>
                <div className="group flex h-[50px] items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 transition focus-within:border-violet-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100/70">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[18px] w-[18px] shrink-0 text-slate-400 transition group-focus-within:text-violet-500"
                  >
                    <rect
                      x="3.5"
                      y="5"
                      width="17"
                      height="14"
                      rx="3"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="m5 7 7 5.5L19 7"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <input
                    autoComplete="email"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    id="email"
                    onChange={(e)=>setLoginData({...loginData,email:e.target.value})}
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-[13px] font-medium text-slate-700"
                >
                  Password
                </label>
                <div className="group flex h-[50px] items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 transition focus-within:border-violet-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100/70">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[18px] w-[18px] shrink-0 text-slate-400 transition group-focus-within:text-violet-500"
                  >
                    <rect
                      x="4.5"
                      y="10"
                      width="15"
                      height="11"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M8 10V7a4 4 0 0 1 8 0v3"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 14.5v2"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <input
                    autoComplete="current-password"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    id="password"
                    name="password"
                    onChange={(e)=>setLoginData({...loginData,password:e.target.value})}
                    placeholder="Enter your password"
                    required
                    type={isPasswordVisible ? "text" : "password"}
                  />
                  {/* Toggle password visibility without changing or submitting the form. */}
                  <button
                    aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                    className="rounded-md p-1 text-slate-400 transition hover:text-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                    onClick={() => setIsPasswordVisible((visible) => !visible)}
                    type="button"
                  >
                    {isPasswordVisible ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-[18px] w-[18px]"
                      >
                        <path
                          d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.7 2.7M9.9 5.2A10.7 10.7 0 0 1 12 5c5.2 0 8.5 4.4 9.5 6-.4.7-1.3 1.8-2.6 2.9M6.2 6.3C4.4 7.4 3.3 9 2.5 11c1 1.6 4.3 6 9.5 6 1 0 1.9-.2 2.7-.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-[18px] w-[18px]"
                      >
                        <path
                          d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="2.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-0.5">
                <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600">
                  <input
                    className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-violet-600 focus:ring-violet-500"
                    name="remember"
                    type="checkbox"
                  />
                  Keep me signed in
                </label>
                <span className="text-right text-[11px] text-slate-400">
                  Your search stays yours.
                </span>
              </div>

              {/* Give clear local-only feedback after valid form submission. */}
              {message && (
                <p
                  aria-live="polite"
                  className="rounded-lg border border-violet-100 bg-violet-50 px-3.5 py-3 text-xs leading-5 text-violet-800"
                  role="status"
                >
                  {message}
                </p>
              )}

              <button
                className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b4be8] via-[#6655eb] to-[#754fe0] text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 active:translate-y-0"
                type="submit"
              >
                Sign in
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                >
                  <path
                    d="M4 10h12m-5-5 5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>

            <div className="my-7 flex items-center gap-4">
              <span className="h-px flex-1 bg-slate-100" />
              <span className="text-[10px] font-medium uppercase tracking-[0.13em] text-slate-400">
                Your next move starts here
              </span>
              <span className="h-px flex-1 bg-slate-100" />
            </div>

            <p className="text-center text-sm text-slate-500">
              New to Careerly?{" "}
              <Link
                className="font-semibold text-violet-700 decoration-violet-300 underline-offset-4 transition hover:text-violet-900 hover:underline"
                href="/register"
              >
                Create an account
              </Link>
            </p>

            <p className="mt-8 text-center text-[10px] leading-5 text-slate-400">
              By continuing, you agree to keep your career goals moving forward.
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
