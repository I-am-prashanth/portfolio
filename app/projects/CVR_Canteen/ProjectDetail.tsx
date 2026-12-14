"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import { FaGithub } from "react-icons/fa6";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from "react-icons/lu";
// import ScreenshotMarquee, { Shot } from "./ScreenshotMarquee";
// import ToolsMarquee, { ToolItem } from "./services/ToolsMarquee";
import { Link } from "lucide-react";
import ScreenshotMarquee, { Shot } from "../components/ScreenshotMarquee";
import ToolsMarquee, { ToolItem } from "../AppointoHealth/services/ToolsMarquee";
// import ScreenshotMarquee, { type Shot } from "./ScreenshotMarquee";
// import ToolsMarquee, { type ToolItem } from "../services/ToolsMarquee";

export type Phase = { name: string; weeks: number; detail: string };
export type Feature = { title: string; description: string; Icon: IconType };

export type ProjectData = {
  title: string;
  subtitle: string;
  role: string;
  duration: string;
  type: string;
  overview: string[]; // one paragraph per item
  shots: Shot[];
  tools: ToolItem[];
  build: { intro: string; phases: Phase[] };
  features: Feature[];
  learnings?: string[]; // optional "What I learned" section
  liveHref?: string; // button hidden if empty
  codeHref?: string; // button hidden if empty
  backHref?: string;
};

// Fades and slides up when it scrolls into view
function Reveal({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
      style={{ ...style, transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

const phaseColors = ["bg-black", "bg-neutral-700", "bg-neutral-500"];

export default function ProjectDetail({ project }: { project: ProjectData }) {
  const {
    title,
    subtitle,
    role,
    duration,
    type,
    overview,
    shots,
    tools,
    build,
    features,
    learnings,
    liveHref,
    codeHref,
    backHref = "/full-stack#past-works",
  } = project;

  const meta = [
    { label: "Role", value: role },
    { label: "Duration", value: duration },
    { label: "Type", value: type },
  ];

  return (
    <main className="bg-white pb-24 pt-24 sm:pt-28">
      {/* ---------- Header ---------- */}
      <header className="mx-auto max-w-4xl px-6 text-center">
        {/* <a
          href={backHref}
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-500 transition hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <LuArrowLeft className="h-4 w-4" aria-hidden />
          All projects
        </a> */}

        <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-black sm:text-7xl">
          {title}
        </h1>
        <p className="mt-2 text-2xl font-semibold text-neutral-500 sm:text-4xl">
          {subtitle}
        </p>

        <dl className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4 text-left">
          {meta.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                {label}
              </dt>
              <dd className="mt-1 text-base font-semibold text-black">{value}</dd>
            </div>
          ))}
        </dl>

        {(liveHref || codeHref) && (
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-black px-5 py-2.5 text-base font-bold text-white shadow-[3px_4px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
              >
                See live
                <LuArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            )}
            {codeHref && (
              <a
                href={codeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-white px-5 py-2.5 text-base font-bold text-black transition hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
              >
                <FaGithub className="h-5 w-5" aria-hidden />
                View code
              </a>
            )}
          </div>
        )}
      </header>

      {/* ---------- Overview ---------- */}
      <Reveal className="mx-auto mt-14 max-w-3xl space-y-4 px-6 text-lg leading-relaxed text-slate-700 sm:mt-20">
        {overview.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>

      {/* ---------- Screenshots: slide left to right ---------- */}
      <div className="mt-10 sm:mt-14">
        <ScreenshotMarquee shots={shots} direction="left" />
      </div>

      {/* ---------- Tech logos: slide left to right, hover for why ---------- */}
      <ToolsMarquee items={tools} direction="right" />

      {/* ---------- How I built it ---------- */}
      <section className="mx-auto mt-8 max-w-4xl px-6 sm:mt-16">
        <Reveal>
          <h2 className="text-3xl font-bold text-black sm:text-5xl">How I built it</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
            {build.intro}
          </p>
        </Reveal>

        {/* Bar: each phase is as wide as the weeks it took */}
        <div className="mt-10 flex flex-wrap gap-3" role="list" aria-label="Project phases">
  {build.phases.map((phase, i) => (
    <Reveal
      key={phase.name}
      delay={i * 150}
      className={`min-w-0 flex-1 rounded-xl px-5 py-4 text-white ${phaseColors[i % phaseColors.length]}`}
    >
      <div>
        <p className="text-sm font-semibold leading-snug sm:text-base">
          {phase.name}
        </p>
        <p className="mt-1 text-sm text-white/70">
          {phase.weeks} {phase.weeks === 1 ? "week" : "weeks"}
        </p>
      </div>
    </Reveal>
  ))}
</div>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {build.phases.map((phase, i) => (
            <Reveal key={phase.name} delay={i * 120}>
              <h3 className="text-lg font-bold text-black">
                {i + 1}. {phase.name}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                {phase.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="mx-auto mt-20 max-w-4xl px-6 sm:mt-28">
        <Reveal>
          <h2 className="text-3xl font-bold text-black sm:text-5xl">Features</h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {features.map(({ title: featureTitle, description, Icon }, i) => (
            <Reveal
              key={featureTitle}
              delay={(i % 2) * 100}
              className="rounded-2xl bg-[#F2F2F2] p-6 shadow-[3px_4px_6px_rgba(0,0,0,0.2)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-bold text-black">{featureTitle}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
                {description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- What I learned (only if provided) ---------- */}
      {learnings && learnings.length > 0 && (
        <section className="mx-auto mt-20 max-w-4xl px-6 sm:mt-28">
          <Reveal>
            <h2 className="text-3xl font-bold text-black sm:text-5xl">What I learned</h2>
            <ul className="mt-6 space-y-3 text-lg leading-relaxed text-slate-700">
              {learnings.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden>→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      {/* ---------- Call to action ---------- */}
      <Reveal className="mx-auto mt-20 max-w-3xl px-6 text-center sm:mt-28">
        <h2 className="text-3xl font-bold text-black sm:text-4xl">
          Want something like this built?
        </h2>
        <Link
          href="/#contact"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-black px-6 py-3 text-base font-bold text-white shadow-[3px_4px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
        >
          Get in touch
          <LuArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Reveal>
    </main>
  );
}
