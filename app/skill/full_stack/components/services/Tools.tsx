"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type ToolItem = { name: string; node: ReactNode };

const SPEED_SECONDS = 35; // time for one full loop. Lower = faster
const COPIES = 4; // the list is repeated so the row always fills wide screens

// Soft fade on both edges (inline style, so it works in every Tailwind version)
const FADE =
  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)";

export default function ToolsMarquee({ items }: { items: ToolItem[] }) {
  const trackRef = useRef<HTMLUListElement>(null);

  // Scroll the row sideways forever using the Web Animations API (no CSS keyframes needed)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof track.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = track.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      { duration: SPEED_SECONDS * 1000, iterations: Infinity, easing: "linear" }
    );

    return () => animation.cancel();
  }, [items]);

  const setPlaying = (playing: boolean) => {
    trackRef.current?.getAnimations().forEach((a) => {
      if (playing) a.play();
      else a.pause();
    });
  };

  return (
    <section aria-label="Tools I use" className="py-12 sm:py-20">
      <div
        className="overflow-hidden motion-reduce:overflow-x-auto"
        style={{ maskImage: FADE, WebkitMaskImage: FADE }}
        onMouseEnter={() => setPlaying(false)}
        onMouseLeave={() => setPlaying(true)}
      >
        <ul ref={trackRef} className="flex w-max items-center will-change-transform">
          {Array.from({ length: COPIES }).flatMap((_, copy) =>
            items.map((item) => (
              <li
                key={`${copy}-${item.name}`}
                aria-hidden={copy > 0}
                className="flex h-12 min-w-[3rem] shrink-0 items-center px-8 text-neutral-400 transition-colors duration-300 hover:text-neutral-800 sm:px-14"
              >
                {item.node}
                {copy === 0 && <span className="sr-only">{item.name}</span>}
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}
