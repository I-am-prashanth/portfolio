"use client";

import { useEffect, useRef, useState } from "react";
import { Pixelify_Sans } from "next/font/google";
import type { IconType } from "react-icons";
import { LuArrowLeft, LuArrowRight, LuBot, LuLayers } from "react-icons/lu";
import {
  SiExpress,
  SiFigma,
  SiFramer,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
} from "react-icons/si";


const pixelFont = Pixelify_Sans({ subsets: ["latin"] });

// Skills.tsx already uses id="services", so pick the id your navbar expects here.
const SECTION_ID = "pricing";

type Tech = { name: string; Icon: IconType };

type Service = {
  id: string;
  tab: string; // text on the tab
  TabIcon: IconType;
  title: string; // big black word(s)
  subtitle: string; // big grey word
  description: string;
  tags: string[]; // dark box
  highlight: string; // white card text
  tech: Tech[]; // logos inside the white card
};

// ---- Edit your services here (UI/UX and Chat Bot text are placeholders) ----
const services: Service[] = [
  {
    id: "fullstack",
    tab: "Full Stack",
    TabIcon: LuLayers,
    title: "FULL STACK",
    subtitle: "development",
    description:
      "Want a full-scale application in a single place? A custom website for your business? Or changes to your existing application? I handle all the features in one place.",
    tags: [".portfolios", ".business", ".startups"],
    highlight: "Complete full-scale application in a single place",
    tech: [
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "Express", Icon: SiExpress },
      { name: "SQL", Icon: SiMysql },
      { name: "MongoDB", Icon: SiMongodb },
    ],
  },
  {
    id: "uiux",
    tab: "UI/UX Design",
    TabIcon: SiFigma,
    title: "UI/UX",
    subtitle: "design",
    description:
      "Want a clean, easy-to-use interface for your product? I design the screens and the flow in Figma and hand over a design that is ready to build.",
    tags: [".websites", ".web apps", ".dashboards"],
    highlight: "Clean, user-friendly design that is ready for development",
    tech: [
      { name: "Figma", Icon: SiFigma },
      { name: "Framer", Icon: SiFramer },
    ],
  },
  {
    id: "chatbot",
    tab: "Chat Bot",
    TabIcon: LuBot,
    title: "CHAT BOT",
    subtitle: "development",
    description:
      "Want a chatbot that answers your customers or automates repetitive work? I build AI agents and chatbots for business applications.",
    tags: [".support", ".automation", ".AI agents"],
    highlight: "AI chatbots and agents built around your business",
    tech: [
      { name: "Python", Icon: SiPython },
      { name: "Node.js", Icon: SiNodedotjs },
    ],
  },
];

// ---------------------------------------------------------------------------

// Items slide up and fade in one after another when the card changes
const revealClass = (shown: boolean) =>
  `transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
    shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
  }`;
const revealStyle = (shown: boolean, step: number) => ({
  transitionDelay: shown ? `${step * 70}ms` : "0ms",
});





// Mounted fresh (key) each time the tab changes, so the reveal replays
function Panel({ service }: { service: Service }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShown(true), 20);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="grid items-start gap-10 md:grid-cols-[1.35fr_1fr] md:gap-8">
      {/* Left: headline, text, buttons */}
      <div>
        <h3
          className={`text-5xl font-extrabold leading-[0.95] tracking-tight text-black sm:text-6xl lg:text-[5rem] ${revealClass(
            shown
          )}`}
          style={revealStyle(shown, 0)}
        >
          {service.title}
        </h3>
        <p
          className={`text-5xl font-bold leading-[1.05] tracking-tight text-neutral-500 sm:text-6xl lg:text-[5rem] ${revealClass(
            shown
          )}`}
          style={revealStyle(shown, 1)}
        >
          {service.subtitle}
        </p>

        <p
          className={`mt-8 max-w-md text-[15px] leading-relaxed text-slate-700 sm:text-base ${revealClass(
            shown
          )}`}
          style={revealStyle(shown, 2)}
        >
          {service.description}
        </p>

        <div
          className={`mt-8 flex flex-wrap items-center gap-4 ${revealClass(
            shown
          )}`}
          style={revealStyle(shown, 3)}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-2xl bg-black px-5 py-2.5 text-base font-bold text-white shadow-[3px_4px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 hover:shadow-[4px_6px_0_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
          >
            Get a quote
            <LuArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center rounded-2xl border border-black bg-white px-5 py-2.5 text-base font-bold text-black transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
          >
            See projects
          </a>
        </div>
      </div>

      {/* Right: layered tags box + white card.
          The card only overlaps the tag box's bottom padding, so no tag is ever covered. */}
      <div className="w-full max-w-[17rem] md:pt-3">
        <ul
          className={`w-fit max-w-full bg-neutral-700 px-3.5 pb-4 pt-3 text-[15px] font-medium leading-snug text-white ${revealClass(
            shown
          )}`}
          style={revealStyle(shown, 2)}
        >
          {service.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div
          className={`relative z-10 -mt-3 ml-auto flex min-h-[10.5rem] w-[88%] flex-col justify-between gap-5 border border-black/20 bg-white p-4 shadow-[8px_8px_0_#3a3a3a] ${revealClass(
            shown
          )}`}
          style={revealStyle(shown, 4)}
        >
          <p className="text-[15px] font-medium leading-snug text-neutral-800">
            {service.highlight}
          </p>

          <ul className="flex flex-wrap items-center gap-3 text-black">
            {service.tech.map(({ name, Icon }) => (
              <li key={name} title={name}>
                <Icon className="h-6 w-6" aria-hidden />
                <span className="sr-only">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  
  const [active, setActive] = useState(0);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const [animatePill, setAnimatePill] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = services.length;
  const go = (dir: number) => setActive((i) => (i + dir + n) % n);

  // Measure the active tab so the black highlight can slide to it
  useEffect(() => {
    const el = tabRefs.current[active];
    const track = trackRef.current;
    if (!el || !track) return;

    const measure = () => {
      const left = el.offsetLeft;
      const width = el.offsetWidth;
      setPill((p) => (p && p.left === left && p.width === width ? p : { left, width }));
    };
    measure();

    // On small screens the tab bar scrolls: bring the active tab to the middle
    const sc = scrollRef.current;
    if (sc && sc.scrollWidth > sc.clientWidth) {
      sc.scrollTo({
        left: el.offsetLeft - (sc.clientWidth - el.offsetWidth) / 2,
        behavior: "smooth",
      });
    }

    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [active]);

  // Don't animate the very first placement of the highlight
  useEffect(() => {
    if (!pill) return;
    const id = window.setTimeout(() => setAnimatePill(true), 60);
    return () => window.clearTimeout(id);
  }, [pill === null]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = services[active];

  return (
    <section
      id={SECTION_ID}
      className="scroll-mt-24 bg-[#F2F2F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="sr-only">What I offer</h2>

        {/* Tab bar */}
        <div className="mx-auto flex w-fit max-w-full items-center gap-2 rounded-full border border-black/70 p-2">
          <button
            type="button"
            aria-label="Previous service"
            onClick={() => go(-1)}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none sm:flex"
          >
            <LuArrowLeft className="h-4 w-4" aria-hidden />
          </button>

          <div
            ref={scrollRef}
            className="min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div
              ref={trackRef}
              role="tablist"
              aria-label="Services"
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(1);
                if (e.key === "ArrowLeft") go(-1);
              }}
              className="relative flex w-max gap-1"
            >
              {/* Sliding black highlight */}
              <span
                aria-hidden
                className={`absolute top-0 h-full rounded-full bg-black ${
                  animatePill
                    ? "transition-[left,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    : ""
                }`}
                style={{
                  left: pill?.left ?? 0,
                  width: pill?.width ?? 0,
                  opacity: pill ? 1 : 0,
                }}
              />

              {services.map((s, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={s.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${s.id}`}
                    aria-selected={isActive}
                    aria-controls="service-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(i)}
                    className={`${pixelFont.className} relative z-10 flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xs uppercase tracking-widest transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none sm:px-5 sm:text-sm ${
                      isActive
                        ? "text-white"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    <s.TabIcon className="h-4 w-4" aria-hidden />
                    {s.tab}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            aria-label="Next service"
            onClick={() => go(1)}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none sm:flex"
          >
            <LuArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>

        {/* One card, content swaps with the tab */}
        <div
          id="service-panel"
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className="mt-10 min-h-[26rem] rounded-[2rem] bg-white p-6 sm:mt-12 sm:rounded-[2.5rem] sm:p-12"
        >
          <Panel key={current.id} service={current} />
        </div>
      </div>
    </section>
  );
}
