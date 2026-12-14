"use client";

import { useEffect, useRef, useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";

// Becomes true once the element has scrolled into view (and stays true)
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

type Offer = { title: string; description: string };

type Props = {
  heading: string;
  offers: Offer[];
  contactText: string;
  contactLabel: string;
  contactHref: string;
};

const cardBase =
  "rounded-2xl bg-[#F2F2F2] p-5 shadow-[3px_4px_6px_rgba(0,0,0,0.25)] transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export default function OfferGrid({
  heading,
  offers,
  contactText,
  contactLabel,
  contactHref,
}: Props) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);

  const reveal = (i: number) => ({
    className: inView
      ? "translate-y-0 opacity-100"
      : "translate-y-6 opacity-0",
    style: { transitionDelay: inView ? `${i * 80}ms` : "0ms" },
  });

  return (
    <section className="px-4 pb-16 sm:px-6">
      <div className="mx-auto max-w-4xl rounded-[2rem] bg-white p-6 sm:rounded-[2.5rem] sm:p-12">
        <h2 className="text-center text-4xl font-bold text-black sm:text-6xl">
          {heading}
        </h2>

        <div ref={ref} className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-2">
          {offers.map((offer, i) => {
            const r = reveal(i);
            return (
              <article
                key={offer.title}
                className={`flex items-center gap-4 ${cardBase} ${r.className}`}
                style={r.style}
              >
                <span
                  aria-hidden
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-black text-2xl font-extrabold italic text-black"
                >
                  {i + 1}
                </span>
                <div className="min-w-0 md:text-center">
                  <h3 className="text-lg font-bold text-black">{offer.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-slate-600">
                    {offer.description}
                  </p>
                </div>
              </article>
            );
          })}

          {/* Last cell: contact call to action */}
          {(() => {
            const r = reveal(offers.length);
            return (
              <div
                className={`flex flex-col items-center justify-center gap-4 ${cardBase} ${r.className}`}
                style={r.style}
              >
                <p className="text-2xl font-light uppercase tracking-wide text-black sm:text-3xl">
                  {contactText}
                </p>
                <a
                  href={contactHref}
                  className="inline-flex items-center gap-3 rounded-xl bg-black px-5 py-2.5 text-base font-semibold text-white shadow-[3px_4px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
                >
                  {contactLabel}
                  <LuArrowUpRight className="h-5 w-5" aria-hidden />
                </a>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
