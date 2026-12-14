"use client";

import { useEffect, useRef, useState } from "react";
import { LuArrowUp } from "react-icons/lu";

// Typing speed: milliseconds per letter. Lower = faster (12 is about 80 letters/second).
const TYPING_SPEED_MS = 12;

type Faq = {
  id: string;
  question: string; // text on the chip
  answer: string; // shown in the top box
  keywords: string[]; // used to match what a visitor types in the input
};

// ---- Edit your questions and answers here ----
// Answers marked TODO are placeholders: replace them with your real answers.
const faqs: Faq[] = [
  {
    id: "about",
    question: "Tell me about yourself?",
    answer:
      "I am Pathigari Prashanth Kumar, currently working at TCS as a Data Science Engineer. I recently graduated from CVR College of Engineering, Hyderabad. I am a full-stack developer and currently upskilling in data science.",
    keywords: ["yourself", "who are you", "about you", "introduce", "background"],
  },
  {
    id: "work",
    question: "What kind of work do you do?",
    answer:
      "I mainly work on full-stack projects, and I also do UI/UX design and develop AI agents and chatbots for business applications.",
    keywords: ["kind of work", "what do you do", "your work", "work do you", "skills", "stack"],
  },
  {
    id: "education",
    question: "Education",
    answer:
      "I recently graduated in Electronics and Communication Engineering from CVR College of Engineering, Hyderabad.",
    keywords: ["education", "study", "studied", "college", "degree", "graduat", "university", "qualification"],
  },
  {
    id: "timeline",
    question: "How long will my project take?",
    // TODO: add real timelines if you want to give numbers
    answer:
      "It depends on the scope and features. Once I know what you need, I will give you a realistic timeline before we start.",
    keywords: ["how long", "timeline", "deadline", "duration", "how fast", "how soon", "delivery"],
  },
  {
    id: "services",
    question: "What services do you offer?",
    answer:
      "Full-stack web development, UI/UX design, and AI agents and chatbots for business applications.",
    keywords: ["service", "offer", "can you build", "website", "web app", "chatbot"],
  },
  {
    id: "source",
    question: "Will I get full source code?",
    // TODO: confirm this matches how you want to work with clients
    answer:
      "Yes. You get the complete source code for your project, so you fully own it.",
    keywords: ["source", "code", "github", "ownership", "repository", "repo"],
  },
  {
    id: "pricing",
    question: "Do you work on fixed price or hourly?",
    // TODO: replace with your real pricing approach
    answer:
      "I am starting out in freelancing, so I quote per project. Tell me what you need and I will send you a fair estimate.",
    keywords: ["price", "pricing", "cost", "hourly", "fixed", "charge", "rate", "budget", "quote", "fee"],
  },
];

const FALLBACK =
  "I do not have a ready answer for that yet. Please use the contact section and I will reply personally.";
// ------------------------------------------------

// Pick the FAQ whose keywords appear most in what the visitor typed
function findFaq(input: string): Faq | undefined {
  const text = input.toLowerCase();
  let best: Faq | undefined;
  let bestScore = 0;

  for (const faq of faqs) {
    const score = faq.keywords.reduce(
      (n, keyword) => n + (text.includes(keyword) ? 1 : 0),
      0
    );
    if (score > bestScore) {
      best = faq;
      bestScore = score;
    }
  }
  return best;
}

export default function Pricing() {
  const [activeId, setActiveId] = useState<string | null>(faqs[0].id);
  const [full, setFull] = useState(faqs[0].answer); // the whole answer
  const [typed, setTyped] = useState(faqs[0].answer); // the part shown so far
  const [typing, setTyping] = useState(false);
  const [run, setRun] = useState(0); // bumps every time a new answer starts
  const [value, setValue] = useState("");

  const boxRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);

  // Letter-by-letter typing. Does not run on first load (run = 0).
  useEffect(() => {
    if (run === 0) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      setTyped(full);
      setTyping(false);
      return;
    }

    let i = 0;
    setTyped("");
    setTyping(true);

    const id = window.setInterval(() => {
      i += 1;
      if (i >= full.length) {
        setTyped(full);
        setTyping(false);
        window.clearInterval(id);
      } else {
        setTyped(full.slice(0, i));
      }
    }, TYPING_SPEED_MS);

    return () => window.clearInterval(id);
  }, [run, full]);

  // If the answer is longer than the box, keep the typing cursor in view
  useEffect(() => {
    const box = boxRef.current;
    const caret = caretRef.current;
    if (!typing || !box || !caret) return;

    const c = caret.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (c.bottom > b.bottom - 16) box.scrollTop += c.bottom - b.bottom + 16;
  }, [typed, typing]);

  // Same box every time: only the text inside changes
  const show = (id: string | null, text: string) => {
    setActiveId(id);
    setFull(text);
    setRun((r) => r + 1);
    if (boxRef.current) boxRef.current.scrollTop = 0;
  };

  return (
    <section
      id="QnA" // use the id your navbar / SectionObserver expects
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[50.5rem]">
        <h2 className="pl-1 text-5xl font-bold text-black sm:pl-5 sm:text-6xl">
          QnA
        </h2>

        {/* Answer box: height follows the full answer, and scrolls if it is very long */}
        <div
          ref={boxRef}
          className="mt-10 flex max-h-[14rem] min-h-[9rem] overflow-y-auto rounded-2xl border border-black bg-white [scrollbar-width:thin] sm:mt-14 sm:max-h-[12rem] sm:min-h-[7.5rem]"
        >
          <div className="my-auto w-full px-5 py-5 sm:pl-20 sm:pr-14">
            {/* Screen readers get the full answer once typing is done */}
            <span className="sr-only" role="status" aria-live="polite">
              {typing ? "" : full}
            </span>

            {/* The not-yet-typed part is invisible but still takes space,
                so the box never grows or re-wraps while typing */}
            <p
              aria-hidden
              className="text-[17px] leading-snug text-black sm:text-[22px]"
            >
              <span>{typed}</span>
              {typing && (
                <span
                  ref={caretRef}
                  className="relative inline-block h-[1em] w-0 align-middle"
                >
                  <span className="absolute left-0 top-0 h-full w-0.5 animate-pulse bg-black motion-reduce:animate-none" />
                </span>
              )}
              <span className="invisible">{full.slice(typed.length)}</span>
            </p>
          </div>
        </div>

        {/* Question chips */}
        <div className="mt-8 flex flex-wrap gap-x-4 gap-y-4 px-0 sm:mt-12 sm:gap-x-6 sm:gap-y-6 sm:px-2.5">
          {faqs.map((faq) => {
            const active = faq.id === activeId;
            return (
              <button
                key={faq.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  if (!active) show(faq.id, faq.answer);
                }}
                className={`rounded-2xl border px-4 py-2 text-[15px] font-bold shadow-[2px_3px_4px_rgba(0,0,0,0.3)] transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none sm:px-5 sm:py-2.5 sm:text-xl ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-black/10 bg-white text-black hover:-translate-y-0.5 hover:shadow-[3px_5px_6px_rgba(0,0,0,0.35)]"
                }`}
              >
                {faq.question}
              </button>
            );
          })}
        </div>

        {/* Input */}
        {/* <form
          onSubmit={(e) => {
            e.preventDefault();
            const question = value.trim();
            if (!question) return;
            const match = findFaq(question);
            show(match ? match.id : null, match ? match.answer : FALLBACK);
            setValue("");
          }}
          className="mx-auto mt-10 w-full sm:mt-14 sm:w-[85%]"
        >
          <div className="relative">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              maxLength={200}
              placeholder="Type any question?"
              aria-label="Type your question"
              className="h-[46px] w-full rounded-2xl border border-black bg-white px-14 text-center text-base font-semibold text-black outline-none placeholder:font-bold placeholder:text-slate-400 focus:ring-2 focus:ring-black/20 sm:text-lg"
            />
            <button
              type="submit"
              aria-label="Send question"
              disabled={!value.trim()}
              className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-[1px_2px_3px_rgba(0,0,0,0.4)] transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
            >
              <LuArrowUp className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </form> */}
      </div>
    </section>
  );
}
