
"use client";

import { LuClock, LuCreditCard, LuStore, LuTicket } from "react-icons/lu";
// import {
//   SiExpress,
//   SiNodedotjs,
//   SiRazorpay,
//   SiReact,
// } from "react-icons/si";

import {
  LuGraduationCap,
  LuSearch,
  LuFilter,
  LuBookOpen,
} from "react-icons/lu";

import {
  SiExpress,
  SiNodedotjs,
  SiReact,
} from "react-icons/si";
import ProjectDetail, { ProjectData } from "../CVR_Canteen/ProjectDetail";
// import ProjectDetail from "../AppointoHealth/ProjectDetail";

// import ProjectDetail, { ProjectData } from "./ProjectDetail";

const cvrResult: ProjectData = {
  title: "CVR Result",
  subtitle: "Full Stack · Academic Result Management",

  role: "Full-Stack Developer",
  duration: "Not specified",
  type: "Web Application",

  overview: [
    "CVR Result is a centralized academic result platform developed to simplify how students access their semester examination results. Previously, the college published results through separate links for each semester, making it difficult for students to find and revisit results from previous semesters, especially when checking older results such as Semester 2.",

    "To solve this problem, I developed a single platform where students can enter their roll number and view all their available semester results in one place. The application also provides advanced filtering options to find students based on academic year, batch, subject and grade. It brings academic records from B.Tech, M.Tech and supplementary examinations into one searchable interface."
  ],

  shots: [
    // Add screenshots when available.
    { src: "/projects/cvr_results/hero.png", caption: "Result search page" },
    { src: "/projects/cvr_results/hero2.png", caption: "Student semester results" },
    // { src: "/projects/cvr_result/filters.png", caption: "Advanced result filters" },
    // { src: "/projects/cvr_result/results.png", caption: "Filtered academic records" },
  ],

  tools: [
    {
      name: "React",
      node: <SiReact className="h-9 w-9" aria-hidden />,
      points: [
        "Built the interactive interface for searching and viewing student results",
        "Implemented reusable components and dynamic filtering functionality"
      ],
    },
    {
      name: "Node.js",
      node: <SiNodedotjs className="h-9 w-9" aria-hidden />,
      points: [
        "Powered the backend application and API services",
        "Managed communication between the frontend and database"
      ],
    },
    {
      name: "Express.js",
      node: <SiExpress className="h-9 w-9" aria-hidden />,
      points: [
        "Developed REST API endpoints for retrieving semester results",
        "Handled student searches and academic result filtering"
      ],
    },
    {
      name: "SQL",
      node: <span className="text-2xl font-bold">SQL</span>,
      points: [
        "Stored and retrieved student examination records",
        "Used SQL queries to filter results by batch, year, subject and grade"
      ],
    },
  ],

  build: {
    intro:
      "I approached the development by first identifying the difficulty of accessing results across multiple semester links. I then built a centralized result retrieval system, developed backend APIs for searching and filtering academic records, and connected everything through a simple React interface.",

    phases: [
      {
        name: "Planning & Database Design",
        detail:
          "Analyzed the existing college result structure and planned a centralized approach to organize semester results, student records, batches, subjects and grades.",
        weeks: 0
      },
      {
        name: "Backend Development",
        detail:
          "Developed the Node.js and Express.js backend with REST APIs to retrieve student results using roll numbers and filter academic records using SQL queries.",
        weeks: 0
      },
      {
        name: "Frontend Development",
        detail:
          "Built the React interface with roll number-based result search, semester-wise result presentation and interactive filters for exploring academic records.",
        weeks: 0
      },
    ],
  },

  features: [
    {
      title: "Centralized Semester Results",
      Icon: LuGraduationCap,
      description:
        "Brings all available semester examination results into one platform, eliminating the need to navigate separate college result links.",
    },
    {
      title: "Roll Number Search",
      Icon: LuSearch,
      description:
        "Allows students to enter their roll number and retrieve their available semester results in one place.",
    },
    {
      title: "Advanced Result Filtering",
      Icon: LuFilter,
      description:
        "Enables filtering of academic records by academic year, batch, subject and grade to quickly find relevant student results.",
    },
    {
      title: "Multiple Academic Programs",
      Icon: LuBookOpen,
      description:
        "Organizes academic results across B.Tech, M.Tech and supplementary examinations through a unified interface.",
    },
  ],

  learnings: [
    "Gained practical experience building a centralized academic data retrieval platform.",
    "Improved SQL query writing and database filtering techniques for handling student examination records.",
    "Learned to design REST APIs that support dynamic search and filtering requirements.",
    "Strengthened my understanding of frontend-backend integration and data presentation using React and Express.js."
  ],

  // Add actual project URLs when available.
  // liveHref: "https://your-live-site.com",
  // codeHref: "https://github.com/username/cvr-result",
};

export default function CvrCanteenPage() {
  return <ProjectDetail project={cvrResult} />;
}
