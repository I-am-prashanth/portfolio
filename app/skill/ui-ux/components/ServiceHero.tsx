"use client";


// import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { LuArrowRight } from "react-icons/lu";



export type Tech = { name: string; Icon: IconType };

type Props = {
  title: string; // big black words
  subtitle: string; // big grey word
  description: string;
  tags: string[]; // dark box
  highlight: string; // white card text
  tech: Tech[]; // logos inside the white card
  ctaHref?: string;
  secondaryHref?: string;
};

// Items slide up and fade in one after another
const revealClass = (shown: boolean) =>
  `transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
    shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
  }`;
const revealStyle = (shown: boolean, step: number) => ({
  transitionDelay: shown ? `${step * 70}ms` : "0ms",
});

export default function ServiceHero({
  title,
  subtitle,
  description,
  tags,
  highlight,
  tech,
  ctaHref = "/#contact",
  secondaryHref = "/projects",
}: Props) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShown(true), 20);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <section className="px-4 pb-16 pt-4 sm:px-6">
      <div className="mx-auto min-h-[26rem] max-w-4xl rounded-[2rem] bg-white p-6 sm:rounded-[2.5rem] sm:p-12">
        <div className="grid items-start gap-10 md:grid-cols-[1.35fr_1fr] md:gap-8">
          {/* Left: headline, text, buttons */}
          <div>
            <h1
              className={`text-5xl font-extrabold leading-[0.95] tracking-tight text-black sm:text-6xl lg:text-[5rem] ${revealClass(
                shown
              )}`}
              style={revealStyle(shown, 0)}
            >
              {title}
            </h1>
            <p
              className={`text-5xl font-bold leading-[1.05] tracking-tight text-neutral-500 sm:text-6xl lg:text-[5rem] ${revealClass(
                shown
              )}`}
              style={revealStyle(shown, 1)}
            >
              {subtitle}
            </p>

            <p
              className={`mt-8 max-w-md text-[15px] leading-relaxed text-slate-700 sm:text-base ${revealClass(
                shown
              )}`}
              style={revealStyle(shown, 2)}
            >
              {description}
            </p>

            <div
              className={`mt-8 flex flex-wrap items-center gap-4 ${revealClass(
                shown
              )}`}
              style={revealStyle(shown, 3)}
            >
              <a
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-2xl bg-black px-5 py-2.5 text-base font-bold text-white shadow-[3px_4px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 hover:shadow-[4px_6px_0_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
              >
                Get a quote
                <LuArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={secondaryHref}
                className="inline-flex items-center rounded-2xl border border-black bg-white px-5 py-2.5 text-base font-bold text-black transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
              >
                See projects
              </a>
            </div>
          </div>

          {/* Right: tags box + white card (overlaps only the tag box's bottom padding) */}
          <div className="w-full max-w-[17rem] md:pt-3">
            <ul
              className={`w-fit max-w-full bg-neutral-700 px-3.5 pb-4 pt-3 text-[15px] font-medium leading-snug text-white ${revealClass(
                shown
              )}`}
              style={revealStyle(shown, 2)}
            >
              {tags.map((tag) => (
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
                {highlight}
              </p>
              <ul className="flex flex-wrap items-center gap-3 text-black">
                {tech.map(({ name, Icon }) => (
                  <li key={name} title={name}>
                    <Icon className="h-6 w-6" aria-hidden />
                    <span className="sr-only">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
