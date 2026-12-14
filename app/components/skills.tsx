"use client";

import { useEffect, useRef, useState } from "react";
import { Pixelify_Sans } from "next/font/google";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import {
  SiC,
  SiJavascript,
  SiPython,
  SiPandas,
  SiNumpy,
  SiTensorflow,
  SiScikitlearn,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";

const pixelFont = Pixelify_Sans({ subsets: ["latin"] });

type Item = { name: string; Icon: IconType };
type Category = {
  id: string;
  label: string; // tablet / desktop tab text
  short: string; // mobile tab text
  items: Item[];
};

// ---- Edit your skills here ----
const categories: Category[] = [
  {
    id: "web",
    label: "Web Development",
    short: "Web",
    items: [
      { name: "React", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express", Icon: SiExpress },
      { name: "Nest.js", Icon: SiNestjs },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "SQL", Icon: SiMysql },
      { name: "Tailwind", Icon: SiTailwindcss },
    ],
  },
  {
    id: "ml",
    label: "Machine Learning",
    short: "ML",
    items: [
      { name: "Python", Icon: SiPython },
      { name: "Pandas", Icon: SiPandas },
      { name: "NumPy", Icon: SiNumpy },
      { name: "TensorFlow", Icon: SiTensorflow },
      { name: "scikit-learn", Icon: SiScikitlearn },
    ],
  },
  {
    id: "coding",
    label: "Coding",
    short: "Coding",
    items: [
      { name: "Java", Icon: FaJava },
      { name: "Python", Icon: SiPython },
      { name: "C", Icon: SiC },
      { name: "JavaScript", Icon: SiJavascript },
    ],
  },
  {
    id: "uiux",
    label: "UI/UX",
    short: "UI/UX",
    items: [
      { name: "Figma", Icon: SiFigma },
      { name: "Framer", Icon: SiFramer },
    ],
  },
  {
    id: "others",
    label: "Others",
    short: "Others",
    items: [
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "VS Code", Icon: VscVscode },
      { name: "Postman", Icon: SiPostman },
    ],
  },
];
// --------------------------------

// Turns true a moment after mount, so items can animate in
function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 30);
    return () => window.clearTimeout(id);
  }, []);
  return ready;
}

/* ---------------- Tablet / desktop: sliding icon row ---------------- */
function Carousel({ items }: { items: Item[] }) {
  const [active, setActive] = useState(Math.min(1, items.length - 1));
  const ready = useReady();
  const startX = useRef<number | null>(null);

  const go = (n: number) =>
    setActive(Math.min(items.length - 1, Math.max(0, n)));

  return (
    <div
      className="relative h-72 touch-pan-y select-none overflow-hidden outline-none [--gap:8.5rem] lg:[--gap:14rem]"
      tabIndex={0}
      aria-label="Skills carousel. Use the left and right arrow keys."
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
      }}
      onPointerCancel={() => {
        startX.current = null;
      }}
    >
      {items.map((item, i) => {
        const offset = i - active;
        const isCenter = offset === 0;
        const visible = Math.abs(offset) <= 1; // centre + one on each side

        return (
          <button
            key={item.name}
            type="button"
            onClick={() => go(i)}
            tabIndex={visible ? 0 : -1}
            aria-label={item.name}
            aria-current={isCenter ? "true" : undefined}
            className="absolute left-1/2 top-[44%] flex flex-col items-center gap-3 rounded-xl p-2 text-white transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-white motion-reduce:transition-none"
            style={{
              transform: `translate(-50%, -50%) translateX(calc(${offset} * var(--gap))) scale(${
                ready ? (isCenter ? 1.5 : 0.9) : 0.5
              })`,
              opacity: ready && visible ? (isCenter ? 1 : 0.7) : 0,
              pointerEvents: visible ? "auto" : "none",
            }}
          >
            <item.Icon className="h-16 w-16" aria-hidden />
            <span className="text-lg font-bold">{item.name}</span>
          </button>
        );
      })}

      {items.length > 1 && (
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show ${item.name}`}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                i === active ? "w-6 bg-white" : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- Mobile: 2-column grid ---------------- */
function Grid({ items }: { items: Item[] }) {
  const ready = useReady();

  return (
    <ul className="grid h-full grid-cols-2 content-start gap-x-3 gap-y-8 overflow-y-auto p-5 pt-8">
      {items.map((item, i) => (
        <li
          key={item.name}
          className={`flex flex-col items-center gap-2 text-center transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
            ready ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
          style={{ transitionDelay: `${i * 70}ms` }}
        >
          <item.Icon className="h-12 w-12" aria-hidden />
          <span className="text-sm font-bold">{item.name}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Main component ---------------- */
export default function SkillTabs() {
  const [activeId, setActiveId] = useState("coding");
  const category = categories.find((c) => c.id === activeId) ?? categories[0];
  const activeIndex = categories.findIndex((c) => c.id === category.id);

  return (
    <div className="mx-auto flex h-[26rem] w-full max-w-md overflow-hidden rounded-2xl bg-black text-white shadow-xl shadow-slate-900/25 md:h-auto md:max-w-5xl md:flex-col">
      {/* Tabs: vertical on the right (mobile), horizontal on top (tablet / desktop) */}
      
      <nav
        aria-label="Skill categories"
        className="relative order-2 flex w-[28%] shrink-0 flex-col border-l border-white/30 md:order-1 md:mx-4 md:h-24 md:w-auto md:flex-row md:border-b md:border-l-0 md:border-white/50"
      >
        {/* Sliding white highlight: moves down on mobile, sideways on tablet / desktop */}
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 w-full p-1.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden"
          style={{
            height: `${100 / categories.length}%`,
            transform: `translateY(${activeIndex * 100}%)`,
          }}
        >
          <span className="block h-full w-full rounded-lg bg-white" />
        </span>
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 hidden h-full p-1.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:block"
          style={{
            width: `${100 / categories.length}%`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        >
          <span className="block h-full w-full rounded-lg bg-white" />
        </span>

        {categories.map((c) => {
          const active = c.id === activeId;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveId(c.id)}
              aria-current={active ? "true" : undefined}
              className={`${pixelFont.className} relative z-10 flex flex-1 items-center justify-center border-b border-white/30 px-2 text-center text-[11px] uppercase leading-snug tracking-wider transition-colors duration-300 last:border-b-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400 motion-reduce:transition-none sm:text-xs md:border-b-0 md:px-4 lg:text-sm ${
                active ? "text-black" : "text-white/60 hover:text-white"
              }`}
            >
              <span className="md:hidden">{c.short}</span>
              <span className="hidden md:inline">{c.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Content: grid on mobile, sliding carousel on tablet / desktop */}
      <div className="order-1 min-w-0 flex-1 md:order-2">
        <div className="h-full md:hidden">
          <Grid key={category.id} items={category.items} />
        </div>
        <div className="hidden md:block">
          <Carousel key={category.id} items={category.items} />
        </div>
      </div>
    </div>
  );
}
