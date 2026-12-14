"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

export type ToolItem = {
  name: string;
  node: ReactNode;
  points?: string[]; // 2 short points shown in the card on hover
};

const SPEED_SECONDS = 35; // time for one full loop. Lower = faster
const COPIES = 4; // the list is repeated so the row always fills wide screens
const TIP_WIDTH = 352; // max width of the description card in px

// Used when a tool has no `points` of its own, so the card always works
const DEFAULT_POINTS: Record<string, string[]> = {
  GSAP: [
    "Smooth, high-performance web animations",
    "Scroll-triggered effects that make a site feel alive",
  ],
  Rasa: [
    "Open-source framework for building AI chatbots and assistants",
    "Understands user intent and keeps full control of your data",
  ],
  "Next.js": [
    "Frontend and backend in a single project, with TypeScript support",
    "Routing is built in and SEO is handled for you",
  ],
  "Tailwind CSS": [
    "Fast, consistent styling without separate CSS files",
    "Responsive designs that are easy to maintain",
  ],
  Figma: [
    "Design screens, prototypes and design systems in one place",
    "Easy handoff from design to code, and quick client feedback",
  ],
  SQL: [
    "Stores structured data like users, orders and payments reliably",
    "Powerful queries and relations for reports and dashboards",
  ],
  MongoDB: [
    "Flexible database that fits fast-changing app data",
    "Scales easily and works naturally with JavaScript and Node.js",
  ],
};

const pointsFor = (item: ToolItem) =>
  item.points?.length ? item.points : DEFAULT_POINTS[item.name];

// Soft fade on both edges
const FADE =
  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)";

type Tip = { name: string; points: string[]; left: number; top: number };

export default function ToolsMarquee({
  items,
  direction = "left",
}: {
  items: ToolItem[];
  direction?: "left" | "right"; // which way the logos move
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  // Scroll the row sideways forever (Web Animations API, no CSS keyframes needed)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof track.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const distance = track.scrollWidth / COPIES;
    const frames =
  direction === "right"
    ? [
        { transform: `translateX(-${distance}px)` },
        { transform: "translateX(0px)" },
      ]
    : [
        { transform: "translateX(0px)" },
        { transform: `translateX(-${distance}px)` },
      ];

const animation = track.animate(frames, {
  duration: SPEED_SECONDS * 1000,
  iterations: Infinity,
  easing: "linear",
});
    return () => animation.cancel();
  }, [items, direction]);

  const setPlaying = (playing: boolean) => {
    trackRef.current?.getAnimations().forEach((a) => {
      if (playing) a.play();
      else a.pause();
    });
  };

  // Card is fixed to the screen just under the logo, kept inside the screen
  const show = (item: ToolItem, el: HTMLElement) => {
    const points = pointsFor(item);
    if (!points) return;

    const r = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const w = Math.min(TIP_WIDTH, vw - 32);
    const centre = r.left + r.width / 2;
    const left = Math.min(Math.max(centre, w / 2 + 16), vw - w / 2 - 16);

    setTip({ name: item.name, points, left, top: r.bottom + 12 });
  };

  const hide = () => setTip(null);

  // Hide the card if the page is scrolled
  useEffect(() => {
    const onScroll = () => setTip(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Small fade-in each time the card changes (card stays visible even if this fails)
  useEffect(() => {
    if (!tip || !cardRef.current || typeof cardRef.current.animate !== "function")
      return;
    cardRef.current.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 200, easing: "ease-out" }
    );
  }, [tip?.name]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section aria-label="Tools I use" className="py-12 sm:py-20 w:400 px:45">
      <div
        className="mx-auto w-full overflow-hidden motion-reduce:overflow-x-auto lg:w-3/4"
        style={{ maskImage: FADE, WebkitMaskImage: FADE }}
        onMouseEnter={() => setPlaying(false)}
        onMouseLeave={() => {
          setPlaying(true);
          hide();
        }}
      >
        <ul ref={trackRef} className="flex w-max items-center will-change-transform">
          {Array.from({ length: COPIES }).flatMap((_, copy) =>
            items.map((item) => (
              <li
                key={`${copy}-${item.name}`}
                aria-hidden={copy > 0}
                tabIndex={copy === 0 && pointsFor(item) ? 0 : -1}
                aria-describedby={tip?.name === item.name ? "tool-tip" : undefined}
                onMouseEnter={(e) => show(item, e.currentTarget)}
                onFocus={(e) => {
                  setPlaying(false);
                  show(item, e.currentTarget);
                }}
                onBlur={() => {
                  setPlaying(true);
                  hide();
                }}
                className="flex h-12 min-w-[3rem] shrink-0 cursor-default items-center px-8 text-neutral-400 outline-none transition-colors duration-300 hover:text-neutral-800 focus-visible:text-neutral-800 sm:px-14"
              >
                {item.node}
                {copy === 0 && <span className="sr-only">{item.name}</span>}
              </li>
            ))
          )}
        </ul>
      </div>

      {/* Description card: rendered on <body> with plain inline styles,
          so no parent element and no Tailwind setting can hide it */}
      {tip &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            id="tool-tip"
            role="tooltip"
            style={{
              position: "fixed",
              left: tip.left,
              top: tip.top,
              transform: "translateX(-50%)",
              width: `min(${TIP_WIDTH}px, calc(100vw - 2rem))`,
              zIndex: 9999,
              pointerEvents: "none",
            }}
          >
            <div
              ref={cardRef}
              style={{
                background: "#ffffff",
                color: "#000000",
                borderRadius: 16,
                padding: "16px 20px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
                border: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <ul
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: "none",
                  display: "grid",
                  gap: 6,
                  fontSize: 15,
                  fontWeight: 500,
                  lineHeight: 1.35,
                }}
              >
                {tip.points.map((point) => (
                  <li key={point} style={{ display: "flex", gap: 8 }}>
                    <span aria-hidden>→</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
