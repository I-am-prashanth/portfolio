"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pixelify_Sans } from "next/font/google";
import type { IconType } from "react-icons";
import { LuArrowLeft, LuArrowRight, LuBot, LuLayers } from "react-icons/lu";
import { SiFigma } from "react-icons/si";

const pixelFont = Pixelify_Sans({ subsets: ["latin"] });

// Distance from the top of the screen. If your main site navbar is also visible
// on these pages, push this one below it (for example "top-24").
const TOP_CLASS = "top-4";

type Tab = {
  href: string; // the route
  label: string; // tablet / desktop text
  short: string; // mobile text
  Icon: IconType;
};

// ---- Edit the tabs / routes here ----
const tabs: Tab[] = [
  { href: "/skill/full_stack", label: "Full Stack", short: "Full Stack", Icon: LuLayers },
  { href: "/skill/ui-ux", label: "UI/UX Design", short: "UI/UX", Icon: SiFigma },
  { href: "/skill/Ai", label: "AI", short: "AI", Icon: LuBot }, // use "Chat Bot" if you prefer
];
// -------------------------------------

export default function ServiceNav() {
  const pathname = usePathname();

  const active = tabs.findIndex(
    (t) => pathname === t.href || pathname.startsWith(`${t.href}/`)
  );

  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const [animatePill, setAnimatePill] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const n = tabs.length;
  const base = Math.max(active, 0);
  const prev = tabs[(base - 1 + n) % n];
  const next = tabs[(base + 1) % n];

  // Measure the active tab so the black highlight can slide to it
  useEffect(() => {
    const track = trackRef.current;
    const el = active >= 0 ? tabRefs.current[active] : null;
    if (!track || !el) return;

    const measure = () => {
      const left = el.offsetLeft;
      const width = el.offsetWidth;
      setPill((p) =>
        p && p.left === left && p.width === width ? p : { left, width }
      );
    };
    measure();

    // If the bar has to scroll sideways on a small screen, centre the active tab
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

  const arrowClass =
    "hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none sm:flex";

  return (
    // Fixed: stays on screen while the page scrolls underneath.
    // The outer layer ignores clicks so it never blocks the page.
    <div
      className={`pointer-events-none fixed inset-x-0 ${TOP_CLASS} z-50 flex justify-center px-3`}
    >
      <nav
        aria-label="Services"
        className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-black/70 bg-[#F2F2F2]/30 p-2 backdrop-blur-md"
      >
        <Link
          href="/"
          aria-label={`Go to ${prev.label}`}
          className={arrowClass}
        >
          <LuArrowLeft className="h-4 w-4" aria-hidden />
        </Link>

        <div
          ref={scrollRef}
          className="min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div ref={trackRef} className="relative flex w-max gap-1">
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
                opacity: pill && active >= 0 ? 1 : 0,
              }}
            />

            {tabs.map((t, i) => {
              const isActive = i === active;
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`${pixelFont.className} relative z-10 flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2.5 text-[11px] uppercase tracking-wider transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none sm:px-5 sm:text-sm sm:tracking-widest ${
                    isActive ? "text-white" : "text-black/70 hover:text-black"
                  }`}
                >
                  <t.Icon className="h-4 w-4" aria-hidden />
                  <span className="sm:hidden">{t.short}</span>
                  <span className="hidden sm:inline">{t.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* <Link
          href={next.href}
          aria-label={`Go to ${next.label}`}
          className={arrowClass}
        >
          <LuArrowRight className="h-4 w-4" aria-hidden />
        </Link> */}
      </nav>
    </div>
  );
}
