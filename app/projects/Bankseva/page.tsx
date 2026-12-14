
"use client";
import {
  LuMessageCircle,
  LuBrain,
  LuScanSearch,
  LuDatabase,
} from "react-icons/lu";

import ProjectDetail, { ProjectData } from "../CVR_Canteen/ProjectDetail";
// import ProjectDetail from "../AppointoHealth/ProjectDetail";

// import ProjectDetail, { ProjectData } from "./ProjectDetail";

const bankSeva: ProjectData = {
  title: "Bank Seva",
  subtitle: "AI Chatbot · NLP · Banking Assistance",

  role: "Full-Stack & NLP Developer",
  duration: "2 Months",
  type: "AI-Powered Web Application",

  overview: [
    "Bank Seva started with a simple idea: make banking-related information easier to access through a conversational interface. Finding answers to common banking questions often requires navigating multiple pages or understanding complex information. I wanted to create a chatbot that could make this process more convenient by allowing users to ask questions in natural language.",

    "I built the chatbot using Rasa, exploring how Natural Language Processing works through intents, entities and conversational flows. The system identifies what a user is asking and extracts relevant information to generate an appropriate response to banking-related queries. I also integrated SQL for storing and managing application data and developed a full-stack interface to make the chatbot accessible through a web application.",

    "The project took approximately two months. I spent the first week building the full-stack foundation, followed by a month learning and implementing NLP concepts and developing the chatbot. I dedicated the remaining month to improving the conversation flows, refining intent recognition, testing responses and enhancing the overall application experience."
  ],

  shots: [
    // Add screenshots when available.
    { src: "/projects/bankseva/hero.png", caption: "Bank Seva homepage" },
    { src: "/projects/bankseva/hero2.png", caption: "Chatbot conversation interface" },
    { src: "/projects/bankseva/hero3.png", caption: "Banking query responses" },
  ],

  tools: [
    {
      name: "Rasa",
      node: <span className="text-2xl font-bold">Rasa</span>,
      points: [
        "Built the conversational chatbot using the Rasa framework",
        "Configured intents, entities and conversation flows for banking queries"
      ],
    },
    {
      name: "Python",
      node: <span className="text-2xl font-bold">Py</span>,
      points: [
        "Implemented chatbot logic and NLP-related functionality",
        "Worked with Python to configure and customize chatbot behavior"
      ],
    },
    {
      name: "NLP",
      node: <span className="text-2xl font-bold">NLP</span>,
      points: [
        "Learned intent classification and entity extraction",
        "Applied natural language processing concepts to understand user queries"
      ],
    },
    {
      name: "SQL",
      node: <span className="text-2xl font-bold">SQL</span>,
      points: [
        "Used SQL for storing and managing application data",
        "Connected database operations with the application backend"
      ],
    },
  ],

  build: {
    intro:
      "Bank Seva was a learning-driven project where I moved from understanding basic NLP concepts to building a working banking assistance chatbot. I divided the development into three stages: establishing the full-stack foundation, implementing conversational intelligence and continuously improving the system through testing.",

    phases: [
      {
        name: "Full-Stack Foundation",
        detail:
          "Started by building the web application foundation, setting up the frontend, backend and SQL database. Established the communication between the application and its backend services.",
        weeks: 1
      },
      {
        name: "NLP & Chatbot Development",
        detail:
          "Spent the next month learning Rasa and implementing NLP concepts. Worked with intents to identify user intentions, entities to extract relevant information and conversational flows to handle banking-related questions.",
        weeks: 4
      },
      {
        name: "Testing & Improvements",
        detail:
          "Dedicated the final month to improving the chatbot through testing and refinement. Worked on intent recognition, conversation handling, response quality and the overall user experience.",
        weeks: 4
      },
    ],
  },

  features: [
    {
      title: "Banking Assistance Chatbot",
      Icon: LuMessageCircle,
      description:
        "Provides a conversational interface where users can ask questions related to banking and receive relevant responses.",
    },
    {
      title: "Intent Recognition",
      Icon: LuBrain,
      description:
        "Uses Rasa's intent classification to understand the purpose behind user messages and identify the type of banking assistance requested.",
    },
    {
      title: "Entity Extraction",
      Icon: LuScanSearch,
      description:
        "Identifies relevant information from user messages using entities, helping the chatbot understand important details within a query.",
    },
    {
      title: "SQL Database Integration",
      Icon: LuDatabase,
      description:
        "Uses SQL to store and manage application data, supporting the backend functionality of the platform.",
    },
  ],

  learnings: [
    "Developed a practical understanding of Natural Language Processing and conversational AI.",
    "Learned how intents and entities help chatbots understand and process natural language queries.",
    "Gained hands-on experience with Rasa, including chatbot configuration and conversation flows.",
    "Improved my Python, SQL and full-stack development skills through application integration.",
    "Learned the importance of testing, refining and improving chatbot responses through iterative development."
  ],

  // Add actual project URLs when available.
  // liveHref: "https://your-live-site.com",
  // codeHref: "https://github.com/username/bank-seva",
};

export default function CvrCanteenPage() {
  return <ProjectDetail project={bankSeva} />;
}
