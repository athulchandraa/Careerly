"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const careerAdvice = [
  {
    category: "Follow through",
    quote: "A thoughtful follow-up can keep a great conversation moving.",
    note: "Thank them, mention one detail you enjoyed, and reaffirm your interest.",
  },
  {
    category: "Make it yours",
    quote: "The strongest applications sound like you, not everyone else.",
    note: "Connect your experience to the role with specific, honest examples.",
  },
  {
    category: "Keep perspective",
    quote: "A no is one answer from one team, not a measure of your potential.",
    note: "Take what you learned, then make room for the next opportunity.",
  },
  {
    category: "Protect your energy",
    quote: "Rest is part of the search. Give yourself the same care you bring to your work.",
    note: "A steady pace will take you further than trying to do everything at once.",
  },
];

export default function CareerAdviceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const transitionTimer = useRef<number | null>(null);
  const activeAdvice = careerAdvice[activeIndex];

  // Fade between advice slides while replacing the active quote.
  const changeSlide = useCallback((nextIndex: number) => {
    setIsVisible(false);

    if (transitionTimer.current !== null) {
      window.clearTimeout(transitionTimer.current);
    }

    transitionTimer.current = window.setTimeout(() => {
      setActiveIndex(nextIndex);
      setIsVisible(true);
      transitionTimer.current = null;
    }, 180);
  }, []);

  // Automatically advance the advice and clean up timers when the slide changes or unmounts.
  useEffect(() => {
    const interval = window.setInterval(() => {
      changeSlide((activeIndex + 1) % careerAdvice.length);
    }, 7000);

    return () => {
      window.clearInterval(interval);

      if (transitionTimer.current !== null) {
        window.clearTimeout(transitionTimer.current);
        transitionTimer.current = null;
      }
    };
  }, [activeIndex, changeSlide]);

  return (
    <section
      aria-label="Career advice"
      className="relative mt-8 overflow-hidden rounded-[26px] bg-gradient-to-br from-[#17142f] via-[#211d4b] to-[#2b2862] px-6 py-7 text-white shadow-[0_24px_70px_-38px_rgba(66,55,170,0.65)] sm:px-9 sm:py-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 animate-pulse rounded-full bg-violet-400/15 blur-[85px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/3 h-48 w-48 rounded-full bg-cyan-300/10 blur-[70px]"
      />

      <div className="relative flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.08] text-violet-200 shadow-inner shadow-white/[0.04]">
              <svg
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  d="M7 11h4V5H6v6c0 3 2 5 5 6m5-6h4V5h-5v6c0 3 2 5 5 6"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                />
              </svg>
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-200">
                Career compass
              </p>
              <p className="mt-0.5 text-[11px] text-indigo-100/55">
                A little perspective for your next move
              </p>
            </div>
          </div>

          <div
            aria-atomic="true"
            aria-live="polite"
            className={`mt-6 min-h-[156px] transition-all duration-300 motion-reduce:transition-none ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200/80">
              {activeAdvice.category}
            </p>
            <blockquote className="mt-2 max-w-3xl text-[1.4rem] font-medium leading-[1.35] tracking-[-0.035em] text-white sm:text-[1.8rem]">
              “{activeAdvice.quote}”
            </blockquote>
            <p className="mt-3 max-w-2xl text-xs leading-5 text-indigo-100/65 sm:text-[13px]">
              {activeAdvice.note}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-5 border-t border-white/10 pt-4 md:min-w-[180px] md:flex-col md:items-end md:justify-end md:border-t-0 md:pt-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-indigo-100/55">
            {String(activeIndex + 1).padStart(2, "0")}{" "}
            <span className="text-indigo-100/30">/</span>{" "}
            {String(careerAdvice.length).padStart(2, "0")}
          </p>
          <div aria-label="Choose career advice slide" className="flex items-center gap-2">
            {careerAdvice.map((advice, index) => (
              <button
                aria-label={`Show advice ${index + 1}: ${advice.category}`}
                aria-pressed={activeIndex === index}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200 ${
                  activeIndex === index
                    ? "w-8 bg-gradient-to-r from-violet-300 to-cyan-200"
                    : "w-2 bg-white/25 hover:bg-white/50"
                }`}
                key={advice.category}
                onClick={() => changeSlide(index)}
                type="button"
              />
            ))}
          </div>
          <p className="hidden text-[10px] text-indigo-100/40 md:block">
            Fresh perspective, every few seconds
          </p>
        </div>
      </div>
    </section>
  );
}
