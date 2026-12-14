"use client";

import { useEffect, useRef } from "react";
import { Montserrat } from "next/font/google";

const headingFont = Montserrat({ subsets: ["latin"] });

type Card = {
  text: string;
  bg: string;
  side: "left" | "right";
};

const cards: Card[] = [
  {
    // Intro
    bg: "bg-[#0F172A]",
    side: "left",
    text: "I'm Pathigari Prashanth Kumar, a recent B.Tech graduate in Electronics and Communication Engineering from CVR College of Engineering, Hyderabad. Although my degree is in ECE, I found my real interest in software, data and AI, and I've spent my time building skills in those areas. I'm currently working at TCS in Nagpur, where I'm learning how real-world projects are built and delivered, and growing into a well-rounded engineer.",
  },
  {
    // Skills
    bg: "bg-[#4F46E5]",
    side: "right",
    text: "My skills cover two sides of building products. On the AI side, I work with data science, AI, data analysis and model training, turning raw data into useful insights and predictions. On the web side, I build with the MERN stack, Next.js, Nest.js and SQL, and I care about clean UI/UX design so that products are easy and enjoyable to use. I like combining both sides to create smart, well-designed products, from the model all the way to the interface.",
  },
  {
    // Future goals
    bg: "bg-[#0F766E]",
    side: "left",
    text: "My goal is to become an AI Engineer and to master agentic AI, the kind of systems that can plan, decide and act on their own. I want to build agentic AI models that solve real business problems, save teams time and automate everyday work. To get there, I'm focused on learning continuously, building practical projects and growing my skills, with the aim of landing a role at one of the top 50 companies, where I can work on challenging problems at scale.",
  },
];

// ---- Tweak these to change the effect ----
const MAX_SCALE_BOOST = 0.07; // 0.07 = card grows 7% when centered
const MIN_OPACITY = 0.6; // opacity when far from center
// ------------------------------------------

export default function About() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportH = window.innerHeight;
      const mid = viewportH / 2;

      refs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - mid);

        // 1 when the card is at the middle of the screen, 0 when far away
        const t = Math.max(0, 1 - distance / (viewportH * 0.5));
        const eased = t * t * (3 - 2 * t); // smoothstep

        el.style.transform = `scale(${1 + MAX_SCALE_BOOST * eased})`;
        el.style.opacity = String(MIN_OPACITY + (1 - MIN_OPACITY) * eased);
        el.style.boxShadow = `0 ${24 * eased}px ${48 * eased}px rgba(15, 23, 42, ${
          0.28 * eased
        })`;
      });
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
    <div
      
      className="mx-auto max-w-5xl px-6 pb-48 pt-24 lg:px-12"
    >
      {/* <p className="text-sm font-semibold uppercase tracking-widest text-[#4F46E5]">
        About
      </p> */}
      <h2
        className={`${headingFont.className} mt-2 text-4xl font-bold text-[#0F172A] sm:text-5xl`}
      >
        About me
      </h2>

      <div className="mt-14 flex flex-col gap-16 md:gap-24">
        {cards.map((card, i) => {
          const isLeft = card.side === "left";

          return (
            <div
              key={i}
              className={`flex ${isLeft ? "justify-start" : "justify-end"}`}
            >
              <div
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`${card.bg} will-change-transform w-full p-7 text-sm leading-relaxed text-white sm:text-base md:w-[80%] md:p-10 md:text-lg ${
                  isLeft
                    ? "origin-left rounded-l-3xl rounded-r-[100px] md:pr-20"
                    : "origin-right rounded-r-3xl rounded-l-[100px] md:pl-20"
                }`}
              >
                {card.text}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
