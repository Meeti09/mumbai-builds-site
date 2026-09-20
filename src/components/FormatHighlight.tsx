"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hackathonFormat } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

/**
 * Sits directly under the hero so the hybrid structure is one of the first
 * things a participant reads.
 *
 * The whole point of this band is the distinction the rest of the site has to
 * keep: 36 hours is the OVERALL hybrid challenge, and the 8-hour offline
 * hackathon is the in-person block inside it. The flow row reads
 * Previous Night → PS Released → 36-Hour Hybrid Challenge → 8-Hour Offline
 * Hackathon, with the last two cards carrying the accent so neither reads as
 * "36 hours, all on site".
 */
export default function FormatHighlight() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".animate-reveal"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id={hackathonFormat.id}
      ref={section}
      className="relative py-10 sm:py-14 md:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto relative">
        <div
          aria-hidden
          className="pointer-events-none absolute left-[8%] top-[10%] w-[40vw] h-[24vw] bg-gradient-to-br from-cyan-500/10 via-blue-500/8 to-transparent blur-[140px] animate-pulse"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-[10%] bottom-[8%] w-[34vw] h-[26vw] bg-gradient-to-tl from-purple-500/10 via-cyan-400/6 to-transparent blur-[120px] animate-pulse"
          style={{ animationDelay: "1.1s" }}
        />

        <div className="p-[2px] rounded-[1.75rem] sm:rounded-[2.5rem] bg-gradient-to-r from-cyan-500/40 via-blue-500/30 to-purple-500/25 shadow-2xl relative z-10">
          <div className="rounded-[1.65rem] sm:rounded-[2.4rem] bg-gradient-to-br from-[#0a0d14] via-[#0f1219] to-[#0a0d14] backdrop-blur-xl p-5 sm:p-8 md:p-12 lg:p-14 relative overflow-hidden">
            <div
              aria-hidden
              className="absolute top-0 inset-x-0 h-[4px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
            />

            {/* headline */}
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-8">
              <div className="space-y-3 sm:space-y-4 max-w-2xl">
                <span className="animate-reveal inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 to-purple-600/10 px-4 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  ⚡ {hackathonFormat.eyebrow}
                </span>
                <h2 className="animate-reveal text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 leading-tight">
                  {hackathonFormat.heading}
                </h2>
                <p className="animate-reveal text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
                  {hackathonFormat.blurb}
                </p>
              </div>

              {/* entry fee — Round 1 and Round 2 always stated together so
                  "Free" can never be read as covering both. */}
              <div className="animate-reveal w-full lg:w-auto lg:min-w-[19rem] lg:max-w-sm rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                  {hackathonFormat.fee.label}
                </p>
                <dl className="mt-3 space-y-2">
                  {hackathonFormat.fee.rounds.map((round) => (
                    <div
                      key={round.tag}
                      className="flex items-baseline justify-between gap-3 border-b border-white/5 pb-2 last:border-0 last:pb-0"
                    >
                      <dt className="text-xs sm:text-sm text-gray-400 shrink-0">
                        {round.tag}
                      </dt>
                      <dd className="text-right text-sm sm:text-base font-semibold text-white">
                        {round.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[11px] sm:text-xs leading-relaxed text-gray-500">
                  {hackathonFormat.fee.note}
                </p>
              </div>
            </div>

            {/* flow */}
            <p className="animate-reveal relative z-10 mt-8 sm:mt-10 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-gray-400">
              {hackathonFormat.flowLabel}
            </p>

            <ol className="relative z-10 mt-4 grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {hackathonFormat.flow.map((item, i) => (
                <li
                  key={item.step}
                  className={`animate-reveal relative rounded-2xl border p-4 sm:p-5 transition-colors duration-300 ${
                    item.emphasis
                      ? "border-cyan-400/40 bg-gradient-to-br from-cyan-500/12 via-blue-500/6 to-transparent shadow-[0_0_40px_-16px_rgba(6,182,212,0.6)]"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-xs sm:text-sm font-bold ${
                        item.emphasis ? "text-cyan-300" : "text-gray-500"
                      }`}
                    >
                      {item.step}
                    </span>
                    <h3
                      className={`text-sm sm:text-base font-bold leading-snug ${
                        item.emphasis ? "text-cyan-100" : "text-white"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-400">
                    {item.body}
                  </p>

                  {/* connector — only where the cards actually sit side by side */}
                  {i < hackathonFormat.flow.length - 1 && (
                    <span
                      aria-hidden
                      className="hidden lg:block absolute -right-[1.15rem] top-1/2 -translate-y-1/2 text-cyan-400/70 text-lg"
                    >
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>

            <p className="animate-reveal relative z-10 mt-6 rounded-xl border-l-4 border-cyan-500 bg-cyan-500/5 p-4 text-xs sm:text-sm leading-relaxed text-gray-300">
              <span className="mr-2 text-base">💡</span>
              {hackathonFormat.clarifier}
            </p>

            <div
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-1/4 w-px h-24 bg-gradient-to-t from-cyan-500/40 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-[12%] w-px h-32 bg-gradient-to-b from-purple-500/40 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
