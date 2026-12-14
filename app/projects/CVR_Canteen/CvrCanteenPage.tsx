"use client";

import { LuClock, LuCreditCard, LuStore, LuTicket } from "react-icons/lu";
import { SiExpress, SiNodedotjs, SiRazorpay, SiReact } from "react-icons/si";
import ProjectDetail, { ProjectData } from "./ProjectDetail";
// import ProjectDetail, { type ProjectData } from "./ProjectDetail";

// ---- Edit the project content here ----
const cvrCanteen: ProjectData = {
    title: "CVR Canteen",
    subtitle: "Full Stack · Online payments",
    role: "Full-Stack Developer",
    type: "Web application",
    // duration: "X weeks",   // TODO: add how long it took and the "Duration" appears
    // If you built this together with others, add: "Built together with [Name]."
    overview: [
        "At my college canteen, the network regularly slows down because everyone pays at the same counter at the same time.",
        "To fix this, I built a simple web application for online canteen payments. Students select a token and pay online, and every token gets a short, readable ID made of the vendor ID, the date and the token number. The counter only has to check the token instead of waiting on a slow payment network.",
    ],

    // Put the files in public/projects/cvr-canteen/ and add them here.
    // Good ones: vendor / token selection, payment, the generated token.
    shots: [
        // { src: "/projects/cvr-canteen/home.png", caption: "Home page" },
        // { src: "/projects/cvr-canteen/tokens.png", caption: "Token selection" },
        // { src: "/projects/cvr-canteen/payment.png", caption: "Payment" },
        // { src: "/projects/cvr-canteen/token.png", caption: "Generated token" },
    ],

    // Logos (hover a logo to see why it was used). Remove any tool you did not use.
    tools: [
        {
            name: "React",
            node: <SiReact className="h-9 w-9" aria-hidden />,
            points: [
                "Fast, responsive interface that works smoothly on a phone",
                "Reusable components keep the app simple to update",
            ],
        },
        {
            name: "Node.js",
            node: <SiNodedotjs className="h-9 w-9" aria-hidden />,
            points: [
                "Runs the JavaScript backend",
                "Handles many small requests at once, like token and payment calls",
            ],
        },
        {
            name: "Express",
            node: <SiExpress className="h-9 w-9" aria-hidden />,
            points: [
                "Lightweight API for creating tokens and keeping count",
                "Handles the payment flow on the server",
            ],
        },
        {
            name: "Razorpay",
            node: <SiRazorpay className="h-9 w-9" aria-hidden />,
            points: [
                "Collects canteen payments online",
                "Secure checkout, so card details never touch my server",
            ],
        },
    ],

    // No timings were given, so the bar shows equal steps.
    // Add weeks: 2 (and so on) to any phase to size the bar by time.
    build: {
        intro: "I started from the real problem at the canteen and built the solution in three steps.",
        phases: [
            {
                name: "Token system",
                detail: "Designed a token ID that is simple, unique and easy to read out at the counter: vendor ID, date and token number.",
                weeks: 0
            },
            {
                name: "Backend",
                detail: "Built the Express API that creates tokens, keeps count of the tokens issued and handles the Razorpay payment flow.",
                weeks: 0
            },
            {
                name: "Frontend",
                detail: "Built the React interface so students can select a token and pay online.",
                weeks: 0
            },
        ],
    },

    features: [
        {
            title: "Online payments",
            Icon: LuCreditCard,
            description: "Students pay through Razorpay, so payments no longer pile up at one counter on the canteen network.",
        },
        {
            title: "Simple token IDs",
            Icon: LuTicket,
            description: "Every token gets a short ID made of the vendor ID, the date and the token number, so it is unique and easy to read out.",
        },
        {
            title: "Vendor-wise tokens",
            Icon: LuStore,
            description: "Each token carries its vendor's ID, so the canteen always knows which vendor it belongs to.",
        },
        {
            title: "Less pressure at the counter",
            Icon: LuClock,
            description: "Payment happens before the student reaches the counter, so the counter only has to check the token.",
        },
    ],
    duration: ""
};

export default function CvrCanteenPage() {
  return <ProjectDetail project={cvrCanteen} />;
}
