"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export type Shot = { src: string; caption: string };

const SPEED_SECONDS = 45; // time for one full loop. Higher = slower
const COPIES = 4; // the list is repeated so the row always fills wide screens

const FADE =
  "linear-gradient(to right, transparent, black 6%, black 94%, transparent)";

// Screenshots slide sideways forever. Hover to pause and look closely.
export default function ScreenshotMarquee({
  shots,
  direction = "right",
}: {
  shots: Shot[];
  direction?: "left" | "right"; // "right" = the row moves from left to right
}) {
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof track.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frames =
      direction === "right"
        ? [{ transform: "translateX(-50%)" }, { transform: "translateX(0)" }]
        : [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }];

    const animation = track.animate(frames, {
      duration: SPEED_SECONDS * 1000,
      iterations: Infinity,
      easing: "linear",
    });
    return () => animation.cancel();
  }, [shots, direction]);

  const setPlaying = (playing: boolean) => {
    trackRef.current?.getAnimations().forEach((a) => {
      if (playing) a.play();
      else a.pause();
    });
  };

  return (
    <section aria-label="Project screenshots" className="py-8 sm:py-12 w-300 pl-70">
      <div
        className="overflow-hidden motion-reduce:overflow-x-auto"
        style={{ maskImage: FADE, WebkitMaskImage: FADE }}
        onMouseEnter={() => setPlaying(false)}
        onMouseLeave={() => setPlaying(true)}
      >
        <ul ref={trackRef} className="flex w-max will-change-transform">
          {Array.from({ length: COPIES }).flatMap((_, copy) =>
            shots.map((shot) => (
              // padding (not gap) keeps the loop exactly seamless
              <li
                key={`${copy}-${shot.src}`}
                aria-hidden={copy > 0}
                className="shrink-0 pr-6 sm:pr-8"
              >
                <figure>
                  <div className="relative aspect-[16/10] w-[19rem] overflow-hidden rounded-xl bg-neutral-100 shadow-[4px_6px_10px_rgba(0,0,0,0.2)] ring-1 ring-black/5 sm:w-[20rem]">
                    <Image
                      src={shot.src}
                      alt={copy === 0 ? shot.caption : ""}
                      fill
                      sizes="448px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-3 text-center text-base font-semibold text-black">
                    {shot.caption}
                  </figcaption>
                </figure>
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}
