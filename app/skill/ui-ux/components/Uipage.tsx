"use client";
import { FaCss3Alt } from "react-icons/fa";
import Footer from "@/app/components/Footer";
import {
  SiFigma,
  SiTailwindcss,
  SiFramer,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiGreensock,
} from "react-icons/si";
// import ToolsMarquee, { ToolItem } from "./ToolsMarquee";
// import PastWorks, { Project } from "./PastWorks";
import ServiceHero from "./ServiceHero";
// import OfferGrid from "./OfferGrid";
import ToolsMarquee, { ToolItem } from "../../full_stack/components/services/ToolsMarquee";
import PastWorks, { Project } from "../../full_stack/components/services/PastWorks";
import OfferGrid from "../../full_stack/components/services/OfferGrid";




// ---- Tools row (scrolls sideways forever; hover a logo to see why it is used) ----
const tools: ToolItem[] = [
  {
    name: "Figma",
    node: <SiFigma className="h-9 w-9" aria-hidden />,
    points: [
      "Designs interfaces, wireframes and interactive prototypes",
      "Creates reusable components and design systems for consistent UI",
    ],
  },
  {
    name: "GSAP",
    node: (
      <span className="text-4xl font-black italic tracking-tighter">
        GSAP
      </span>
    ),
    points: [
      "Creates smooth, high-performance animations and transitions",
      "Builds scroll-triggered effects and interactive web experiences",
    ],
  },
  {
    name: "Tailwind CSS",
    node: <SiTailwindcss className="h-9 w-9" aria-hidden />,
    points: [
      "Builds modern, responsive interfaces using utility-first CSS",
      "Maintains consistent spacing, colors and typography across layouts",
    ],
  },
  {
    name: "Framer Motion",
    node: <SiFramer className="h-9 w-9" aria-hidden />,
    points: [
      "Adds fluid animations and transitions to React applications",
      "Creates interactive UI elements with gesture and layout animations",
    ],
  },
  {
    name: "React",
    node: <SiReact className="h-9 w-9" aria-hidden />,
    points: [
      "Builds reusable and component-driven user interfaces",
      "Creates dynamic and interactive web experiences",
    ],
  },
  {
    name: "Next.js",
    node: <SiNextdotjs className="h-9 w-9" aria-hidden />,
    points: [
      "Develops fast, SEO-friendly and production-ready web applications",
      "Supports server rendering, routing and optimized performance",
    ],
  },
  {
  name: "Adobe Photoshop",
  node: (
    <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-current text-xl font-bold">
      Ps
    </span>
  ),
  points: [
    "Edits images and creates custom visual assets for digital interfaces",
    "Supports image manipulation, compositions and visual enhancements",
  ],
},
  {
    name: "HTML5",
    node: <SiHtml5 className="h-9 w-9" aria-hidden />,
    points: [
      "Structures accessible and semantic web page content",
      "Provides the foundation for modern web interfaces",
    ],
  },
  {
    name: "CSS3",
    node: <FaCss3Alt className="h-9 w-9" aria-hidden />,
    points: [
      "Styles layouts, typography, colors and visual components",
      "Creates responsive designs using Flexbox, Grid and animations",
    ],
  },
];

// ---- What I can offer ----
const offers = [
  {
    title: "UI/UX Design",
    description:
      "Design clean, modern and user-friendly interfaces that balance visual appeal, usability and functionality across digital products.",
  },
  {
    title: "Wireframing & Prototyping",
    description:
      "Create wireframes, user flows and interactive prototypes to visualize ideas and validate layouts before development.",
  },
  {
    title: "Website & Landing Page Design",
    description:
      "Design engaging business websites, portfolios and landing pages that communicate your brand and encourage user interaction.",
  },
  {
    title: "Responsive Web Design",
    description:
      "Build adaptable layouts that provide a consistent and seamless experience across desktops, tablets and mobile devices.",
  },
  {
    title: "Design Systems & Components",
    description:
      "Create reusable UI components, typography, color palettes and design systems to maintain consistency across applications.",
  },
  {
    title: "Interactive Animations",
    description:
      "Add smooth transitions, scroll-triggered animations and engaging micro-interactions using GSAP and Framer Motion.",
  },
  {
    title: "Website Redesign",
    description:
      "Transform outdated websites into modern, visually appealing and user-friendly experiences with improved layouts and navigation.",
  },
  {
    title: "Frontend UI Development",
    description:
      "Convert Figma designs into responsive, pixel-conscious interfaces using React, Next.js and Tailwind CSS.",
  },
  {
    title: "UX Improvement",
    description:
      "Improve navigation, content hierarchy, accessibility and interaction patterns to make digital products easier to use.",
  },
  {
    title: "Existing UI Modifications",
    description:
      "Update existing interfaces, fix visual inconsistencies, improve layouts and add new interactive components.",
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


  return (
    <main className="min-h-screen bg-[#F2F2F2]">
      <ServiceHero
  title="UI / UX"
  subtitle="design & experience"
  description="Create intuitive, visually engaging and user-friendly digital experiences. From wireframes and interactive prototypes to responsive interfaces and smooth animations, I turn ideas into designs that look great and feel effortless to use."
  tags={[".web design", ".prototyping", ".interaction design"]}
  highlight="Designing beautiful, intuitive and engaging digital experiences"
  tech={[
    { name: "Figma", Icon: SiFigma },
    { name: "GSAP", Icon: SiGreensock },
    { name: "Tailwind CSS", Icon: SiTailwindcss },
    { name: "Framer Motion", Icon: SiFramer },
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