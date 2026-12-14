"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Montserrat, Pixelify_Sans } from "next/font/google";
import type { IconType } from "react-icons";
import { LuArrowRight } from "react-icons/lu";
import {
  SiNextdotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiPython,
  SiPandas,
  SiTensorflow,
  SiScikitlearn,
  SiFigma,
  SiTailwindcss,
  SiFramer,
} from "react-icons/si";
import SkillTabs from "./skills";

const headingFont = Montserrat({ subsets: ["latin"] });
const pixelFont = Pixelify_Sans({ subsets: ["latin"] });

// On touch devices a card opens when its top edge passes this line.
// 0 = top of the screen, 1 = bottom. Try 0.3 for "30% from the top".
const TRIGGER_FROM_TOP = 0.55;

type Tech = { name: string; Icon: IconType; brand: string }; // brand = colour shown on hover

type Skill = {
  title: string;
  description: string;
  tech: Tech[]; // shown as black & white logos
  color: string; // card colour (also used for the button text)
  image: string; // put the files in public/skills/
  href: string;
  side: "left" | "right"; // which edge the panel folds out from
};

const skills: Skill[] = [
  {
    title: "Full Stack",
    description:
      "I build complete web apps with Next.js, Express, SQL and MongoDB, from the database all the way to the interface.",
    tech: [
      { name: "Next.js", Icon: SiNextdotjs, brand: "#000000" },
      { name: "Express", Icon: SiExpress, brand: "#000000" },
      { name: "SQL", Icon: SiMysql, brand: "#4479A1" }, // swap for SiPostgresql if you prefer
      { name: "MongoDB", Icon: SiMongodb, brand: "#47A248" },
    ],
    color: "#0F172A",
    image: "/full_stack4.webp",
    href: "/skill/full_stack",
    side: "left",
  },
  {
    title: "AI & Data",
    description:
      "I turn raw data into insights and working models, from analysis and model training to AI-powered features.",
    tech: [
      { name: "Python", Icon: SiPython, brand: "#3776AB" },
      { name: "Pandas", Icon: SiPandas, brand: "#150458" },
      { name: "TensorFlow", Icon: SiTensorflow, brand: "#FF6F00" },
      { name: "scikit-learn", Icon: SiScikitlearn, brand: "#F7931E" },
    ],
    color: "#4F46E5",
    image: "/ai.webp",
    href: "/skill/skill/full_stack",
    side: "right", // folds in from right to left
  },
  {
    title: "UI / UX",
    description:
      "I design clean, easy-to-use interfaces in Figma and then build them in code, so the final product matches the design.",
    tech: [
      { name: "Figma", Icon: SiFigma, brand: "#F24E1E" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, brand: "#06B6D4" },
      { name: "Framer", Icon: SiFramer, brand: "#0055FF" },
    ],
    color: "#0F766E",
    image: "/ui.png",
    href: "/skill/full_stack",
    side: "left",
  },
];

// Content slides in from the side the panel opens from, one item after another
const revealClass = (open: boolean, isRight: boolean) =>
  `transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
    open
      ? "translate-x-0 opacity-100"
      : isRight
      ? "translate-x-8 opacity-0"
      : "-translate-x-8 opacity-0"
  }`;

const revealStyle = (open: boolean, step: number) => ({
  transitionDelay: open ? `${240 + step * 90}ms` : "0ms",
});

type PopIn = { open: boolean; index: number };

// White tile with a black logo. On hover it lifts, tilts and the logo
// turns into its brand colour. In the open panel the logos also pop in one by one.
// The name is kept for screen readers (no tooltip text).
function TechLogo({
  name,
  Icon,
  brand,
  className,
  pop,
  tip = "bottom",
}: Tech & {
  className: string;
  pop?: PopIn;
  tip?: "top" | "bottom";
}) {
  return (
    <li
      className={
        pop
          ? `group/tip relative transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
              pop.open ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`
          : "group/tip relative"
      }
      style={
        pop
          ? { transitionDelay: pop.open ? `${460 + pop.index * 70}ms` : "0ms" }
          : undefined
      }
    >
      <span
        style={{ "--brand": brand } as CSSProperties}
        className={`group flex items-center justify-center rounded-xl bg-white text-black shadow-sm transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:-rotate-6 hover:scale-110 hover:shadow-lg hover:shadow-black/30 motion-reduce:transition-none motion-reduce:hover:transform-none ${className}`}
      >
        <Icon
          className="h-1/2 w-1/2 transition-colors duration-300 group-hover:text-[var(--brand)]"
          aria-hidden
        />
        <span className="sr-only">{name}</span>
      </span>

      {/* Name tooltip: fades and slides in on hover */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-slate-900 opacity-0 shadow-lg shadow-black/25 transition-all duration-200 ease-out group-hover/tip:translate-y-0 group-hover/tip:scale-100 group-hover/tip:opacity-100 motion-reduce:transition-none ${
          tip === "top"
            ? "bottom-full mb-3 translate-y-1 scale-95"
            : "top-full mt-2.5 -translate-y-1 scale-95"
        }`}
      >
        {name}
        <span
          className={`absolute left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-white ${
            tip === "top" ? "-bottom-1" : "-top-1"
          }`}
        />
      </span>
    </li>
  );
}

export default function Skills() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Touch devices (no hover): open the card that is at the trigger line.
  // Card height is fixed, so opening/closing never shifts the page.
  useEffect(() => {
    const noHover = window.matchMedia("(hover: none)");
    if (!noHover.matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const line = vh * TRIGGER_FROM_TOP;
      let active: number | null = null;

      for (let i = 0; i < cardRefs.current.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        // last card whose top passed the line and that is still on screen
        if (rect.top <= line && rect.bottom > vh * 0.1) active = i;
      }

      setOpenIndex((prev) => (prev === active ? prev : active));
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
  }, []);

  return (
    <section
      id="services" // matches the "services" key in SectionObserver
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24 lg:px-12 sm: pb-100"
    >
      <p className="text-sm font-semibold uppercase tracking-widest text-[#4F46E5]">
        Skills
      </p>
      <h2
        className={`${headingFont.className} mt-2 text-4xl font-bold text-[#0F172A] sm:text-5xl`}
      >
        My Skills
      </h2>
      <p className="mt-3 max-w-xl text-slate-600">
        What I build and the tools I use.{" "}
        <span className="hidden [@media(hover:hover)]:inline">
          Hover over a card to see the details.
        </span>
      </p>

      <div className="mx-auto mt-12 flex w-full max-w-4xl flex-col gap-6 mb-40">
        {skills.map((skill, i) => {
          const open = openIndex === i;
          const isRight = skill.side === "right";

          return (
            <div
              key={skill.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              tabIndex={0}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setOpenIndex(i);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse")
                  setOpenIndex((cur) => (cur === i ? null : cur));
              }}
              onFocus={() => setOpenIndex(i)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null))
                  setOpenIndex((cur) => (cur === i ? null : cur));
              }}
              className={`relative flex h-[380px] w-full overflow-hidden rounded-2xl bg-slate-200 outline-none transition-shadow duration-500 focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 md:h-[420px] ${
                isRight ? "flex-row-reverse" : ""
              } ${open ? "shadow-2xl shadow-slate-900/20" : "shadow-md"}`}
            >
              {/* ---------- Panel: thin strip -> full panel ---------- */}
              <div
                className={`relative h-full shrink-0 overflow-hidden text-white transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  open ? "w-full md:w-[26rem]" : "w-16"
                }`}
                style={{ backgroundColor: skill.color }}
              >
                {/* Rotated label (collapsed state) */}
                <span
                  aria-hidden
                  className={`${pixelFont.className} absolute inset-0 flex items-center justify-center text-xl uppercase tracking-widest transition-opacity duration-300 [writing-mode:vertical-rl] ${
                    isRight ? "" : "rotate-180"
                  } ${open ? "opacity-0" : "opacity-100 delay-300"}`}
                >
                  {skill.title}
                </span>

                {/* Full content (open state). Fixed width so text never reflows mid-animation */}
                <div
                  className={`absolute top-0 flex h-full w-[min(calc(100vw-3rem),26rem)] flex-col justify-center gap-4 p-6 md:p-10 ${
                    isRight ? "right-0" : "left-0"
                  } ${open ? "" : "pointer-events-none"}`}
                >
                  <h3
                    className={`${pixelFont.className} text-3xl uppercase leading-none md:text-4xl ${revealClass(
                      open,
                      isRight
                    )}`}
                    style={revealStyle(open, 0)}
                  >
                    {skill.title}
                  </h3>

                  <p
                    className={`text-[15px] leading-relaxed text-white/90 md:text-base ${revealClass(
                      open,
                      isRight
                    )}`}
                    style={revealStyle(open, 1)}
                  >
                    {skill.description}
                  </p>

                  <ul
                    className={`relative z-10 flex flex-wrap gap-3 ${revealClass(
                      open,
                      isRight
                    )}`}
                    style={revealStyle(open, 2)}
                  >
                    {skill.tech.map((t, idx) => (
                      <TechLogo
                        key={t.name}
                        {...t}
                        className="h-11 w-11"
                        pop={{ open, index: idx }}
                      />
                    ))}
                  </ul>

                  <a
                    href={skill.href}
                    tabIndex={open ? 0 : -1}
                    style={{ color: skill.color, ...revealStyle(open, 3) }}
                    className={`mt-1 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold shadow-md shadow-black/20 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${revealClass(
                      open,
                      isRight
                    )}`}
                  >
                    Learn More
                    <LuArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </div>

              {/* ---------- Image + tech chips (always visible) ---------- */}
              <div className="relative h-full min-w-0 flex-1 overflow-hidden bg-slate-300">
                <Image
                  src={skill.image}
                  alt={`${skill.title} skills`}
                  fill
                  sizes="(min-width: 768px) 480px, 280px"
                  className={`object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    open ? "scale-100" : "scale-110"
                  }`}
                />

                {/* Soft shadow next to the panel, gives the fold some depth */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-y-0 w-24 from-black/35 to-transparent transition-opacity duration-700 ${
                    isRight
                      ? "right-0 bg-gradient-to-l"
                      : "left-0 bg-gradient-to-r"
                  } ${open ? "opacity-100" : "opacity-0"}`}
                />

                <ul className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  {skill.tech.map((t) => (
                    <TechLogo key={t.name} {...t} className="h-9 w-9" tip="top" />
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    <SkillTabs />
    </section>
  );
}
