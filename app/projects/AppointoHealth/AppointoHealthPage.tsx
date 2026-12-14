"use client";

import {
  LuBuilding2,
  LuCreditCard,
  LuLayoutDashboard,
  LuLock,
  LuUser,
} from "react-icons/lu";
import {
  SiFigma,
  SiRazorpay,
  SiSupabase,
  SiTailwindcss,
} from "react-icons/si";
import ProjectDetail, { ProjectData } from "./ProjectDetail";
// import ProjectDetail, { type ProjectData } from "./ProjectDetail";

// ---- Edit the project content here ----
const appointo: ProjectData = {
  title: "Appointo Health",
  subtitle: "Full Stack · 2 months",
  role: "UI/UX Designer & Full-Stack Developer",
  duration: "2 months",
  type: "Web application",

  // If you built this together with a friend, add: "Built together with [Name]."
  overview: [
    "Many hospitals still have no online booking system, so patients wait in long queues just to book an outpatient (OP) appointment.",
    "Appointo Health is a platform where patients can find a doctor, book an appointment online and pay the consultation fee in advance, while hospitals and admins manage everything from their own dashboards.",
  ],

  // Add more screenshots: admin, hospital and user dashboards, booking and payment.
  // Put the files in public/projects/appointo/
  shots: [
    { src: "/projects/appointo/hero.png", caption: "Home page" },
    { src: "/projects/appointo/signup2.png", caption: "Sign-up page" },
    { src: "/projects/appointo/mobile1.png", caption: "Mobile view" },
    { src: "/projects/appointo/appoinment.png", caption: "Booking slot view" },
    { src: "/projects/appointo/hero2.png", caption: "section2 view" },
    // { src: "/projects/appointo/admin.png", caption: "Admin dashboard" },
    // { src: "/projects/appointo/hospital.png", caption: "Hospital dashboard" },
    // { src: "/projects/appointo/user.png", caption: "User dashboard" },
    // { src: "/projects/appointo/payment.png", caption: "Payment" },
  ],

  // Logos (hover a logo to see why it was used). Remove any tool you did not use.
  tools: [
    {
      name: "Figma",
      node: <SiFigma className="h-9 w-9" aria-hidden />,
      points: [
        "Designed every screen and the booking flow for patients, hospitals and admins",
        "Gave me a clear design to build from",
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
        "Frontend and backend (API routes) in a single project",
        "Routing is built in, so pages load fast",
      ],
    },
    {
      name: "Tailwind CSS", // TODO: remove if you did not use it
      node: <SiTailwindcss className="h-9 w-9" aria-hidden />,
      points: [
        "Consistent, responsive styling across all dashboards",
        "Quick to build and easy to maintain",
      ],
    },
    {
      name: "Supabase",
      node: <SiSupabase className="h-9 w-9" aria-hidden />,
      points: [
        "Database for doctors, hospitals, patients and appointments",
        "Ready-made API that speeds up backend work",
      ],
    },
    {
      name: "Razorpay",
      node: <SiRazorpay className="h-9 w-9" aria-hidden />,
      points: [
        "Collects consultation fees online",
        "Secure checkout, so card details never touch my server",
      ],
    },
  ],

  build: {
    intro:
      "I built Appointo Health end to end in two months, starting with the design and finishing with a working product.",
    phases: [
      {
        name: "UI/UX design",
        weeks: 3,
        detail:
          "Mapped the booking flow for patients, hospitals and admins, and designed every screen in Figma before writing any code.",
      },
      {
        name: "Backend",
        weeks: 3,
        detail:
          "Built the API with Next.js and stored the data in Supabase. Added sign-in for admins, hospitals and patients, doctor verification, appointment management and Razorpay payments.",
      },
      {
        name: "Frontend",
        weeks: 2,
        detail:
          "Built the interface in Next.js to match the Figma designs and connected every screen to the API.",
      },
    ],
  },

  features: [
    {
      title: "Admin dashboard",
      Icon: LuLayoutDashboard,
      description:
        "Monitor hospitals, doctors and appointments in one place. Doctors are added only by the admin after their background is verified, and the same doctor cannot be added twice.",
    },
    {
      title: "Hospital dashboard",
      Icon: LuBuilding2,
      description:
        "Track hospital data, doctors and appointments, accept or reject requests, review today's appointments and see appointment charts.",
    },
    {
      title: "User dashboard",
      Icon: LuUser,
      description: "Patients manage their profile and view their appointments.",
    },
    {
      title: "Authentication",
      Icon: LuLock,
      description: "Secure sign-in for admins, hospitals and patients.",
    },
    {
      title: "Payment gateway",
      Icon: LuCreditCard,
      description:
        "Patients pay the consultation fee online through Razorpay when they book.",
    },
  ],

  // Optional: add 2-3 real lessons and they appear as a "What I learned" section
  // learnings: ["...", "..."],

  // Add these links and the buttons appear:
  // liveHref: "https://your-live-site.com",
  // codeHref: "https://github.com/your-username/appointo-health",
};

export default function AppointoHealthPage() {
  return <ProjectDetail project={appointo} />;
}
