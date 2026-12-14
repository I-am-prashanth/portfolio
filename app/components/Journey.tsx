"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import { LuCode, LuDatabase, LuLayers } from "react-icons/lu";
import { SiMysql, SiPython } from "react-icons/si";
import Education from "./Education";

// The black line fills down to this point of the screen (0.5 = the middle)
const FILL_LINE = 0.5;
// On touch screens a card opens when it reaches this point (0.3 = 30% from the top)
const MOBILE_TRIGGER = 0.3;

type Tech = { name: string; Icon: IconType };
type Job = {
  company: string;
  period: string; // always visible
  summary: string; // always visible
  details: string[]; // shown when the card opens
  tech: Tech[]; // shown when the card opens
  side: "left" | "right"; // side of the line on tablet / desktop
};

// ---- Edit your journey here (oldest at the top) ----
const jobs: Job[] = [
  {
    company: "Virtuasa",
    period: "Feb 2026 – Mar 2026",
    summary: "Selected for a full-time role after clearing the interview.",
    details: ["Completed remote training in advanced Java, Python and SQL."],
    tech: [
      { name: "Java", Icon: FaJava },
      { name: "Python", Icon: SiPython },
      { name: "SQL", Icon: SiMysql },
    ],
    side: "left",
  },
  {
    company: "Sankalp Institute",
    period: "Mar 2026 – May 2026",
    summary: "Taught DSA and Python.",
    details: ["Also taught full stack development to placement students."],
    tech: [
      { name: "DSA", Icon: LuCode },
      { name: "Python", Icon: SiPython },
      { name: "Full Stack", Icon: LuLayers },
    ],
    side: "right",
  },
  {
    company: "TCS",
    period: "Jul 2026 – Present",
    summary: "Joined as a Data Science Engineer.",
    details: ["Currently working at TCS in Nagpur."], // TODO: add what you work on
    tech: [{ name: "Data Science", Icon: LuDatabase }],
    side: "left",
  },
];
// -----------------------------------------------------

export default function Journey() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [reached, setReached] = useState(0); // how many dots the black line has passed
  const [touchMode, setTouchMode] = useState(false); // phones and tablets (no hover)
  const [finished, setFinished] = useState(false); // black line has reached the end

  // Phones / tablets have no hover, so cards open by scrolling instead
  useEffect(() => {
    const mq = window.matchMedia("(hover: none)");
    const apply = () => setTouchMode(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const fillLine = vh * FILL_LINE;
      const triggerLine = vh * MOBILE_TRIGGER;

      // 1) Black fill grows with the scroll until the middle of the screen, then stays
      const wrap = wrapRef.current;
      const fill = fillRef.current;
      if (wrap && fill) {
        const r = wrap.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (fillLine - r.top) / r.height));
        fill.style.height = `${p * 100}%`;
        setFinished((prev) => (prev === p >= 1 ? prev : p >= 1));
      }

      // 2) Dots turn black once the line reaches them; find the card at the trigger line
      let passed = 0;
      let best: number | null = null;
      let bestDist = Infinity;

      for (let i = 0; i < rowRefs.current.length; i++) {
        const el = rowRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centre = rect.top + rect.height / 2;
        if (centre <= fillLine) passed++;

        const dist = Math.abs(centre - triggerLine);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      }

      setReached((prev) => (prev === passed ? prev : passed));

      if (touchMode) {
        const active = bestDist < vh * 0.3 ? best : null;
        setOpenIndex((prev) => (prev === active ? prev : active));
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [touchMode]);

  return (
    <div
      id="journey"
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24 lg:px-12"
    >
      <h2 className="text-5xl font-bold text-black sm:text-6xl">My Journey</h2>

      <div ref={wrapRef} className="relative mt-14 sm:mt-20">
        {/* Line: grey track with a black fill on top of it */}
        <div
          aria-hidden
          className="absolute bottom-0 left-4 top-0 w-1 -translate-x-1/2 rounded-full bg-neutral-200 md:left-1/2"
        >
          <div
            ref={fillRef}
            className="w-full rounded-full bg-black"
            style={{ height: 0 }}
          />
        </div>

        <ol>
          {jobs.map((job, i) => {
            const open = openIndex === i;
            const lit = open || i < reached;
            const isLeft = job.side === "left";

            return (
              <li
                key={job.company}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                className="relative grid min-h-[20rem] grid-cols-[2rem_1fr] items-center gap-x-3 md:min-h-[17rem] md:grid-cols-[1fr_3rem_1fr] md:gap-x-0"
              >
                {/* Dot on the line */}
                <span
                  aria-hidden
                  className="relative z-10 col-start-1 row-start-1 justify-self-center md:col-start-2"
                >
                  <span
                    className={`block h-4 w-4 rounded-full border-2 transition-all duration-500 motion-reduce:transition-none ${
                      lit
                        ? "border-black bg-black"
                        : "border-neutral-300 bg-white"
                    } ${open ? "scale-150 ring-4 ring-black/10" : "scale-100"}`}
                  />
                </span>

                {/* Card */}
                <div
                  className={`relative col-start-2 row-start-1 ${
                    isLeft ? "md:col-start-1" : "md:col-start-3"
                  }`}
                >
                  {/* Connector between card and line (tablet / desktop) */}
                  <span
                    aria-hidden
                    className={`absolute top-1/2 hidden h-1 w-8 -translate-y-1/2 transition-colors duration-500 md:block ${
                      isLeft ? "right-0" : "left-0"
                    } ${lit ? "bg-black" : "bg-neutral-200"}`}
                  />

                  <article
                    tabIndex={0}
                    aria-expanded={open}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setOpenIndex(i);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse")
                        setOpenIndex((cur) => (cur === i ? null : cur));
                    }}
                    onFocus={() => {
                      if (!touchMode) setOpenIndex(i);
                    }}
                    onBlur={() => {
                      if (!touchMode)
                        setOpenIndex((cur) => (cur === i ? null : cur));
                    }}
                    className={`w-full max-w-md rounded-2xl border bg-neutral-50 p-5 outline-none transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-black motion-reduce:transition-none md:p-6 ${
                      isLeft ? "md:ml-auto md:mr-8" : "md:ml-8 md:mr-auto"
                    } ${
                      open
                        ? "border-black shadow-[0_12px_30px_rgba(0,0,0,0.15)] md:scale-[1.03]"
                        : "border-black/5 shadow-[0_4px_14px_rgba(0,0,0,0.08)]"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                      {job.period}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-black">
                      {job.company}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600">
                      {job.summary}
                    </p>

                    {/* More details: grow open smoothly */}
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`mt-4 border-t border-black/10 pt-4 transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
                            open
                              ? "translate-y-0 opacity-100 delay-200"
                              : "translate-y-2 opacity-0"
                          }`}
                        >
                          <ul className="space-y-1.5 text-[15px] leading-snug text-black">
                            {job.details.map((detail) => (
                              <li key={detail} className="flex gap-2">
                                <span aria-hidden>→</span>
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>

                          {job.tech.length > 0 && (
                            <ul className="mt-4 flex flex-wrap gap-2">
                              {job.tech.map(({ name, Icon }) => (
                                <li
                                  key={name}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-neutral-200/70 px-3 py-1 text-xs font-semibold text-neutral-800"
                                >
                                  <Icon className="h-3.5 w-3.5" aria-hidden />
                                  {name}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-2 md:flex md:justify-center">
        <span
          className={`inline-block cursor-default rounded-xl border-2 bg-neutral-200 px-5 py-3 text-sm font-semibold text-black transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-105 hover:shadow-[3px_4px_0_rgba(0,0,0,0.25)] motion-reduce:transition-none motion-reduce:hover:transform-none ${
            finished ? "border-black" : "border-neutral-300"
          }`}
        >
          To be continued…
        </span>
      </div>
      <Education />
    </div>
  );
}
