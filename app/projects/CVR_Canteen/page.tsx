
"use client";

import { LuClock, LuCreditCard, LuStore, LuTicket } from "react-icons/lu";
import {
  SiExpress,
  SiNodedotjs,
  SiRazorpay,
  SiReact,
} from "react-icons/si";

import ProjectDetail, { ProjectData } from "./ProjectDetail";

const cvrCanteen: ProjectData = {
  title: "CVR Canteen",
  subtitle: "Full Stack · Online Payments",

  role: "Full-Stack Developer",
  duration: "Not specified",
  type: "Web Application",

  overview: [
    "CVR Canteen was built to simplify the food ordering and payment experience within my college campus. During busy hours, students often had to wait at the counter because multiple people were trying to make payments simultaneously, putting additional pressure on the canteen's network and payment process.",

    "To address this problem, I developed a web application that allows students to select a canteen vendor, choose a token and complete payments online. Once the payment process is completed, the system generates a unique and readable token ID using the vendor ID, date and token number. This makes it easier for canteen staff to identify and verify orders without handling every payment directly at the counter.",
  ],

  shots: [
    // Add screenshots when available.
    { src: "/projects/cvr_canteen/hero.png", caption: "Canteen homepage" },
    { src: "/projects/cvr_canteen/hero2.png", caption: "Vendor selection" },
    // { src: "/projects/cvr_canteen/hero3.png", caption: "Online payment" },
    { src: "/projects/cvr_canteen/Mobile_view.png", caption: "Generated token" },
  ],

  tools: [
    {
      name: "React",
      node: <SiReact className="h-9 w-9" aria-hidden />,
      points: [
        "Built the interactive and responsive student-facing interface",
        "Used reusable components to organize the application UI",
      ],
    },
    {
      name: "Node.js",
      node: <SiNodedotjs className="h-9 w-9" aria-hidden />,
      points: [
        "Powered the server-side application",
        "Handled application requests and backend operations",
      ],
    },
    {
      name: "Express.js",
      node: <SiExpress className="h-9 w-9" aria-hidden />,
      points: [
        "Created REST API endpoints for token management",
        "Managed token generation and payment-related operations",
      ],
    },
    {
      name: "Razorpay",
      node: <SiRazorpay className="h-9 w-9" aria-hidden />,
      points: [
        "Integrated online payment functionality",
        "Connected the checkout process with backend payment handling",
      ],
    },
  ],

  build: {
    intro:
      "I approached the development by first understanding the canteen's payment bottleneck, then implementing the backend token and payment workflow, and finally connecting everything through a student-friendly interface.",

    phases: [
      {
          name: "Planning & Token System",
          detail: "Designed the vendor-based token identification system. Each token contains the vendor ID, date and token number, making it easier to identify and verify orders.",
          weeks: 0
      },
      {
          name: "Backend Development",
          detail: "Developed the Node.js and Express.js backend to manage API requests, maintain token counts, generate unique token IDs and integrate the Razorpay payment workflow.",
          weeks: 0
      },
      {
          name: "Frontend Development",
          detail: "Built the React interface that allows students to select vendors, choose tokens and complete the online payment process through an intuitive user experience.",
          weeks: 0
      },
    ],
  },

  features: [
    {
      title: "Online Payments",
      Icon: LuCreditCard,
      description:
        "Integrated Razorpay to allow students to complete payments online instead of relying entirely on payments at the physical canteen counter.",
    },
    {
      title: "Unique Token Generation",
      Icon: LuTicket,
      description:
        "Generates readable token IDs using the vendor ID, date and token number, making individual orders easier to identify.",
    },
    {
      title: "Vendor-Based Management",
      Icon: LuStore,
      description:
        "Associates tokens with individual vendors, helping organize orders and identify which vendor is responsible for fulfilling them.",
    },
    {
      title: "Reduced Counter Congestion",
      Icon: LuClock,
      description:
        "Moves the payment process online, reducing payment-related activity at the counter and making token verification simpler.",
    },
  ],

  learnings: [
    "Learned how to integrate a third-party payment gateway into a full-stack application.",
    "Gained practical experience designing unique token identification and vendor-based workflows.",
    "Improved my understanding of frontend-backend communication and REST API development.",
  ],

  // Add actual project URLs when available.
  // liveHref: "https://your-live-site.com",
  // codeHref: "https://github.com/username/cvr-canteen",
};

export default function CvrCanteenPage() {
  return <ProjectDetail project={cvrCanteen} />;
}
