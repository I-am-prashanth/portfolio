import Image from "next/image";
import Link from "next/link";

type Project = {
  title: string;
  badge: string;
  img: string; // path inside /public, e.g. /projects/appointo.png
  desc: string;
  stack: string[];
  learn: string;
  live?: string;
  code?: string;
};

// Edit this array only: swap images, links and text with your real ones.
const projects: Project[] = [
  {
    title: "Appointo Health",
    badge: "Full Stack",
    img: "/projects/appointo/hero.png",
    desc: "Full-stack project for booking appointments online, with authentication, payment gateway, and admin, doctor and user dashboards.",
    stack: ["Next.js", "Tailwind", "My sql", "RazorPay"],
    learn: "/projects/AppointoHealth",
    // learn: "/projects/AppointoHealth",
    
    live: "https://www.appointohealth.in/",
    // code: "#",
  },
  {
    title: "CVR Canteen",
    badge: "Full Stack",
    img: "/projects/cvr_canteen/hero.png",
    desc: "A website for college canteens: payment gateway, food ordering, vendor dashboard and authentication.",
    stack: ["Next.js", "Tailwind", "Prisma", "Razorpay"],
    learn: "/projects/CVR_Canteen",
    // live: "#",
    code: "#",
  },
  {
    title: "CVR Result",
    badge: "Full Stack",
    img: "/projects/cvr_results/hero.png",
    desc: "Web app that shows a student's semester marks and results in one place.",
    stack: ["Next.js", "Tailwind", "Node"],
    learn: "/projects/CVR_Result",
    // live: "#",
    code: "/projects/CVR_Result",
  },
  {
    title: "Appointo Health (UI)",
    badge: "UI/UX Design",
    img: "/projects/appointo/hero.png",
    desc: "Designed the Appointo Health interface from the user's requirements.",
    stack: ["Figma"],
    learn: "projects/onGoing",
    live: "#",
  },
  {
    title: "Personal Portfolio",
    badge: "UI/UX Design",
    img: "/projects/portfolio/hero.png",
    desc: "A personal portfolio built to showcase my skills and projects properly.",
    stack: ["Next.js", "Tailwind", "Framer Motion"],
    learn: "projects/OnGoing",
    // live: "#",
  },
  {
    title: "Personal Chatbot",
    badge: "RAG",
    img: "/projects/chatbot.png",
    desc: "A RAG application that answers questions about my portfolio.",
    stack: ["Next.js", "LangChain", "Vector DB"],
    learn: "projects/OnGoing",
    // live: "#",
    // code: "#",
  },
  {
    title: "Heart Cardio Check System",
    badge: "Machine Learning",
    img: "/projects/heart/hero.png",
    desc: "Heart cardio check system using a GNN and a DenseNet-121 model. Add your dataset and real metric here.",
    stack: ["Next.js", "Python", "PyTorch"],
    learn: "/projects/heart",
    // live: "#",
    code:"#"
  },
  {
    title: "Bank Seva",
    badge: "Machine Learning",
    img: "/projects/bankseva/hero.png",
    desc: "A chatbot that answers questions related to banks, built with NLTK and NLP.",
    stack: ["Next.js", "Python", "NLP"],
    learn: "/projects/Bankseva",
    // live: "#",
    code:"/projects/Bankseva"
  },
];

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 pb-16 pt-10">
      {/* Header pill */}
      <div className="mb-12 flex justify-center">
        <Link
          href="/"
          aria-label="Back to home"
          className="inline-flex items-center gap-4 rounded-full border-[1.5px] border-black py-1.5 pl-2 pr-9 transition-colors hover:bg-neutral-100"
        >
          <span
            aria-hidden="true"
            className="grid h-11 w-11 place-items-center rounded-full bg-black text-xl text-white"
          >
            &larr;
          </span>
          <h1 className="text-3xl font-medium sm:text-4xl text-black">My Projects</h1>
        </Link>
      </div>

      {/* Cards: flex-wrap + justify-center keeps the last row centered */}
      <section
        aria-label="Projects"
        className="flex flex-wrap justify-center gap-8"
      >
        {projects.map((p) => (
          <article
            key={p.title}
            className="flex text-black w-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_18px_rgba(0,0,0,0.14)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(0,0,0,0.2)] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]"
          >
            <div className="relative aspect-video bg-gradient-to-br from-neutral-900 to-neutral-900 ">
              <Image
                src={p.img}
                alt={`${p.title} screenshot`}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="object-cover"
              />
              <span className="absolute right-2.5 top-2.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-900 shadow">
                {p.badge}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5">
              <h2 className="text-center text-lg font-semibold">{p.title}</h2>
              <p className="flex-1 text-center text-sm leading-relaxed text-neutral-600">
                {p.desc}
              </p>

              <div className="flex flex-wrap justify-center gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-xs font-semibold"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-1 flex justify-center gap-3">
                <Link
                  href={p.learn}
                  className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white transition hover:brightness-125"
                >
                  Learn More
                </Link>
                {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Live
                </a>)}


                {p.code && (
                  <a
                    href={p.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border-[1.5px] border-red-600 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Code
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
