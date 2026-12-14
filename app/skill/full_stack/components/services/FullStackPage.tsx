"use client";

import { usePathname } from "next/navigation";
import { LuDatabase } from "react-icons/lu";
import {
  SiExpress,
  SiFigma,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";
import ServiceHero from "./ServiceHero";
import ToolsMarquee, { type ToolItem } from "./ToolsMarquee";
import OfferGrid from "./OfferGrid";
import PastWorks, { type Project } from "./PastWorks";
import Footer from "@/app/components/Footer";

// ---- Tools row (scrolls sideways forever; hover a logo to see why it is used) ----
const tools: ToolItem[] = [
  {
    name: "GSAP",
    node: <span className="text-4xl font-black italic tracking-tighter">GSAP</span>,
    points: [
      "Smooth, high-performance web animations",
      "Scroll-triggered effects that make a site feel alive",
    ],
  },
  {
    name: "Rasa",
    node: (
      <span className="border-2 border-current px-1.5 font-mono text-2xl font-black tracking-[0.2em]">
        RASA
      </span>
    ),
    points: [
      "Open-source framework for building AI chatbots and assistants",
      "Understands user intent and keeps full control of your data",
    ],
  },
  {
    name: "Next.js",
    node: (
      <span className="text-4xl font-light tracking-[0.15em]">
        NEXT<span className="text-lg tracking-normal">.JS</span>
      </span>
    ),
    points: [
      "Frontend and backend in a single project, with TypeScript support",
      "Routing is built in and SEO is handled for you",
    ],
  },
  {
    name: "Tailwind CSS",
    node: <SiTailwindcss className="h-9 w-9" aria-hidden />,
    points: [
      "Fast, consistent styling without separate CSS files",
      "Responsive designs that are easy to maintain",
    ],
  },
  {
    name: "Figma",
    node: <SiFigma className="h-9 w-9" aria-hidden />,
    points: [
      "Design screens, prototypes and design systems in one place",
      "Easy handoff from design to code, and quick client feedback",
    ],
  },
  {
    name: "SQL",
    node: <LuDatabase className="h-9 w-9" aria-hidden />,
    points: [
      "Stores structured data like users, orders and payments reliably",
      "Powerful queries and relations for reports and dashboards",
    ],
  },
  {
    name: "MongoDB",
    node: <SiMongodb className="h-9 w-9" aria-hidden />,
    points: [
      "Flexible database that fits fast-changing app data",
      "Scales easily and works naturally with JavaScript and Node.js",
    ],
  },
];

// ---- What I can offer ----
const offers = [
  {
    title: "Full Scale Application",
    description: "Covers backend, frontend and APIs for SaaS applications.",
  },
  {
    title: "Services for Websites",
    description:
      "I provide services in monthly plans, which cover the total website and database management.",
  },
  {
    title: "Modifying Existing Website",
    description: "I can modify your website to fix bugs or add more features.",
  },
  {
    title: "Single Page Applications",
    description:
      "I can make single-page applications like hero pages and special animated components.",
  },
  {
    title: "Payment Gateway",
    description: "I can also add a payment gateway to your website.",
  },
];

// ---- Past works (placeholders for projects 2 and 3: edit them) ----
const projects: Project[] = [
  {
    title: "Appointo Health",
    description:
      "A Full stack  website used to book appoiments.",
    image: "/projects/appointo/hero.png",
    learnMoreHref: "/projects/AppointoHealth",
    liveHref: "https://www.appointohealth.in/",
  },
  {
    title: "CVR Canteen",
    description: "Made a website to order item for collage canteen",
    image: "/projects/cvr_canteen/hero.png",
    learnMoreHref: "/projects/CVR_Canteen",
    // liveHref: "#",
    code:"#"
  },
  {
    title: "CVR Result",
    description: "Made a appication where all the results can see at one place.",
    image: "/projects/cvr_results/hero.png",
    learnMoreHref: "/projects/CVR_Result",
    // liveHref: "#"https://github.com/I-am-prashanth/my-mini-project,
    code:"https://github.com/I-am-prashanth/my-mini-project"
  },
  
  
];

export default function FullStackPage() {
  const pathname = usePathname();

  const isFullStackDisabled = pathname === "/skill/full_stack";

  return (
    <main className="min-h-screen bg-[#F2F2F2]">
      <ServiceHero
        title="FULL STACK"
        subtitle="development"
        description="Want a full-scale application in a single place? A custom website for your business? Or changes to your existing application? I handle all the features in one place."
        tags={[".portfolios", ".business", ".startups"]}
        highlight="Complete full-scale application in a single place"
        tech={[
          { name: "Next.js", Icon: SiNextdotjs },
          { name: "Express", Icon: SiExpress },
          { name: "SQL", Icon: SiMysql },
          { name: "MongoDB", Icon: SiMongodb },
        ]}
      />

      <ToolsMarquee items={tools} />

      <OfferGrid
        heading="what I can offer"
        offers={offers}
        contactText="Want to contact"
        contactLabel="Book an appointment"
        contactHref="/#contact"
      />

      <PastWorks projects={projects} />
      <Footer />
    </main>
  );
}