"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

export type Project = {
  title: string;
  description: string;
  image: string; // put the files in public/projects/
  learnMoreHref: string;
  liveHref?: string;
  code?:string;
};

// Position of project i relative to the active one: -1 (left), 0 (centre), 1 (right)
const offsetOf = (i: number, active: number, n: number) => {
  const half = Math.floor(n / 2);
  let o = i - active;
  if (o > half) o -= n;
  if (o < -half) o += n;
  return o;
};

// Title, text and buttons fade in whenever the project changes
function Info({ project }: { project: Project }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShown(true), 20);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div
      className={`mx-auto mt-6 max-w-md text-center transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <h3 className="text-2xl font-semibold uppercase tracking-wide text-black sm:text-3xl">
        {project.title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
        {project.description}
      </p>

      <div className="mt-6 flex items-center justify-center gap-4">
        <a
          href={project.learnMoreHref}
          className="rounded-xl bg-black px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-[3px_4px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
        >
          Learn more
        </a>
        {project.liveHref && 
        <a
          href={project.liveHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-[3px_4px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-reduce:transition-none"
        >
          See live
        </a>
}
       {project.code && 
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-[3px_4px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-reduce:transition-none"
        >
          See Code
        </a>
}
      </div>
    </div>
  );
}

export default function PastWorks({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);

  const n = projects.length;
  const go = (dir: number) => setActive((i) => (i + dir + n) % n);

  return (
    <div id="projects" className="scroll-mt-28 px-4 pb-24 pt-8 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="pl-1 text-5xl font-bold text-black sm:pl-5 sm:text-6xl">
          Past Works
        </h2>

        {/* 3D carousel: centre project flat and large, neighbours tilted */}
        <div
          className="relative mt-10 h-[14rem] touch-pan-y select-none overflow-hidden outline-none [--gap:min(36vw,19rem)] sm:mt-14 sm:h-[19rem]"
          style={{ perspective: "1200px" }}
          tabIndex={0}
          aria-label="Projects carousel. Use the left and right arrow keys."
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          onPointerDown={(e) => {
            startX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          }}
          onPointerCancel={() => {
            startX.current = null;
          }}
        >
          {projects.map((p, i) => {
            const o = offsetOf(i, active, n);
            const centre = o === 0;
            const visible = Math.abs(o) <= 1;

            return (
              <button
                key={p.title}
                type="button"
                onClick={() => setActive(i)}
                tabIndex={visible ? 0 : -1}
                aria-label={p.title}
                aria-current={centre ? "true" : undefined}
                className="absolute left-1/2 top-1/2 aspect-[16/10] w-[min(72vw,26rem)] overflow-hidden rounded-xl bg-white shadow-[4px_6px_10px_rgba(0,0,0,0.25)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-black motion-reduce:transition-none"
                style={{
                  transform: `translate(-50%, -50%) translateX(calc(${o} * var(--gap))) rotateY(${
                    o * 38
                  }deg) scale(${centre ? 1 : 0.6})`,
                  opacity: visible ? (centre ? 1 : 0.85) : 0,
                  zIndex: centre ? 10 : 5,
                  pointerEvents: visible ? "auto" : "none",
                }}
              >
                <Image
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  fill
                  sizes="416px"
                  className="object-cover object-top"
                />
              </button>
            );
          })}
        </div>

        {/* Arrows and dots */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => go(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
          >
            <LuChevronLeft className="h-5 w-5" aria-hidden />
          </button>

          <div className="flex gap-2">
            {projects.map((p, i) => (
              <button
                key={p.title}
                type="button"
                aria-label={`Show ${p.title}`}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  i === active ? "w-6 bg-black" : "w-2 bg-black/25 hover:bg-black/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next project"
            onClick={() => go(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
          >
            <LuChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <Info key={active} project={projects[active]} />
      </div>
    </div>
  );
}
