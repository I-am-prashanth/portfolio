"use client";

import { useId, useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaChessKnight } from "react-icons/fa6";
import {
  LuAward,
  LuBookOpen,
  LuChevronDown,
  LuGamepad2,
  LuPenTool,
} from "react-icons/lu";

// ---- Edit your details here ----
const education = [
  {
    level: "B.Tech · Electronics & Communication Engineering (ECE)",
    place: "CVR College of Engineering, Hyderabad",
    meta: ["2022 – 2026", "CGPA 8.5"],
  },
  {
    level: "Intermediate · MPC",
    place: "Sri Chaitanya Junior College, Hyderabad",
    meta: ["955 / 1000"],
  },
  {
    level: "School",
    place: "St. Anthony's High School, Sangareddy",
    meta: ["9.8 / 10"],
  },
];

const hobbies: { name: string; Icon: IconType }[] = [
  { name: "Chess", Icon: FaChessKnight },
  { name: "Reading books", Icon: LuBookOpen },
  { name: "Creative designing", Icon: LuPenTool },
  { name: "Playing video games", Icon: LuGamepad2 },
];

// Add `href: "https://..."` to any certificate and a "View" link appears
const certificates: { title: string; detail: string; href?: string }[] = [
  { title: "Ebax", detail: "C and Python" }, // TODO: check the name and add the full title
  { title: "GCCF", detail: "2025" }, // TODO: add the full certificate name
  { title: "Winter Boot Camp", detail: "IIT Guwahati" },
];
// --------------------------------

// Content slides up and fades in one item after another when a section opens
const revealClass = (open: boolean) =>
  `transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
  }`;
const revealStyle = (open: boolean, i: number) => ({
  transitionDelay: open ? `${150 + i * 80}ms` : "0ms",
});

type Section = {
  id: string;
  title: string;
  content: (open: boolean) => ReactNode;
};

const sections: Section[] = [
  {
    id: "education",
    title: "Education",
    content: (open) => (
      <ul className="space-y-6">
        {education.map((item, i) => (
          <li
            key={item.level}
            className={revealClass(open)}
            style={revealStyle(open, i)}
          >
            <h3 className="text-lg font-bold text-black">{item.level}</h3>
            <p className="mt-0.5 text-base text-neutral-600">{item.place}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {item.meta.map((m) => (
                <li
                  key={m}
                  className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-semibold text-neutral-800"
                >
                  {m}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "hobbies",
    title: "Hobbies",
    content: (open) => (
      <ul className="grid gap-3 sm:grid-cols-2">
        {hobbies.map(({ name, Icon }, i) => (
          <li
            key={name}
            className={`flex items-center gap-3 rounded-xl bg-neutral-100 px-4 py-3 text-base font-semibold text-black ${revealClass(
              open
            )}`}
            style={revealStyle(open, i)}
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden />
            {name}
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "certificates",
    title: "Certificates",
    content: (open) => (
      <ul className="space-y-3">
        {certificates.map((c, i) => (
          <li
            key={c.title}
            className={`flex items-center gap-4 rounded-xl bg-neutral-100 px-4 py-3 ${revealClass(
              open
            )}`}
            style={revealStyle(open, i)}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white">
              <LuAward className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold text-black">{c.title}</h3>
              <p className="text-sm text-neutral-600">{c.detail}</p>
            </div>
            {c.href && (
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                className="shrink-0 text-sm font-semibold text-black underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                View
              </a>
            )}
          </li>
        ))}
      </ul>
    ),
  },
];

export default function Education() {
  const [openId, setOpenId] = useState<string | null>(null); // one section open at a time
  const baseId = useId();

  return (
    <div
      aria-label="More about me"
      className="mx-auto max-w-4xl space-y-4 px-6 py-16"
    >
      {sections.map((section) => {
        const open = openId === section.id;
        const buttonId = `${baseId}-${section.id}-button`;
        const panelId = `${baseId}-${section.id}-panel`;

        return (
          <div key={section.id}>
            <h2>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : section.id)}
                className={`flex w-full items-center justify-between px-5 py-3 text-left text-lg font-medium transition-[background-color,color,border-radius] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none sm:text-xl ${
                  open
                    ? "rounded-t-xl bg-black text-white"
                    : "rounded-xl bg-neutral-200 text-black hover:bg-neutral-300"
                }`}
              >
                {section.title}
                <LuChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
                    open ? "rotate-180" : ""
                  }`}
                  aria-hidden
                />
              </button>
            </h2>

            {/* Panel grows from 0 to its full height */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="rounded-b-xl border border-t-0 border-black/15 bg-white p-5 sm:p-6">
                  {section.content(open)}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
