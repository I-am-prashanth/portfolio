"use client";

import { useEffect } from "react";
import { useNavStore } from "./store/useNavStore";

const names: Record<string, string> = {
  home: "Home",
  about: "About Me",
  services: "Services",
  projects: "Projects",
  QnA: "QnA",
  contact: "Contact",
};

// Where the "trigger line" sits on screen (0 = top, 1 = bottom)
const LINE_SCROLLING_DOWN = 0.5;
const LINE_SCROLLING_UP = 0.5; // higher line = section above activates sooner

export default function SectionObserver() {
  const setActiveSection = useNavStore((state) => state.setActiveSection);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]")
    );
    if (sections.length === 0) return;

    let ticking = false;
    let lastScrollY = window.scrollY;
    let goingUp = false;

    const update = () => {
      ticking = false;

      const line =
        window.innerHeight * (goingUp ? LINE_SCROLLING_UP : LINE_SCROLLING_DOWN);

      // Active = the last section whose top has passed the trigger line
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) {
          current = section;
        }
      }

      // At the very bottom of the page, force the last section
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1];

      setActiveSection(names[current.id] ?? current.id);
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastScrollY) {
        goingUp = y < lastScrollY;
        lastScrollY = y;
      }
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [setActiveSection]);

  return null;
}
