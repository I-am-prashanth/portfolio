"use client";

import { usePathname } from "next/navigation";
// import { LuDatabase } from "react-icons/lu";

import Footer from "@/app/components/Footer";
// import ToolsMarquee, { ToolItem } from "./ToolsMarquee";
// import OfferGrid from "./OfferGrid";
// import PastWorks, { Project } from "./PastWorks";
import ServiceHero from "./ServiceHero";
import {
  SiPython,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiStreamlit,
} from "react-icons/si";

import {
  LuDatabase,
  LuBrainCircuit,
  LuBot,
} from "react-icons/lu";
import ToolsMarquee, { ToolItem } from "@/app/projects/AppointoHealth/services/ToolsMarquee";
import OfferGrid from "../../full_stack/components/services/OfferGrid";
import PastWorks, { Project } from "../../full_stack/components/services/PastWorks";
// import {
//   SiPython,
//   SiPandas,
//   SiScikitlearn,
//   SiStreamlit,
// } from "react-icons/si";


// ---- Tools row (scrolls sideways forever; hover a logo to see why it is used) ----
const tools: ToolItem[] = [
  {
    name: "Python",
    node: <SiPython className="h-9 w-9" aria-hidden />,
    points: [
      "Core programming language for data science and machine learning",
      "Used for data processing, automation and AI development",
    ],
  },
  {
    name: "NumPy",
    node: <SiNumpy className="h-9 w-9" aria-hidden />,
    points: [
      "Fast numerical computing with multidimensional arrays",
      "Performs mathematical operations and scientific calculations",
    ],
  },
  {
    name: "Pandas",
    node: <SiPandas className="h-9 w-9" aria-hidden />,
    points: [
      "Cleans, transforms and analyzes structured datasets",
      "Handles missing values, filtering and data manipulation",
    ],
  },
  {
    name: "Scikit-learn",
    node: <SiScikitlearn className="h-9 w-9" aria-hidden />,
    points: [
      "Builds machine learning models for classification and regression",
      "Supports preprocessing, model evaluation and feature selection",
    ],
  },
  {
    name: "SQL",
    node: <LuDatabase className="h-9 w-9" aria-hidden />,
    points: [
      "Queries and manages structured data from relational databases",
      "Joins, aggregations and reporting for data-driven decisions",
    ],
  },
  {
    name: "Matplotlib",
    node: <SiPython className="h-9 w-9" aria-hidden />,
    points: [
      "Creates charts and visual representations of datasets",
      "Helps identify trends, patterns and relationships in data",
    ],
  },
  {
    name: "Streamlit",
    node: <SiStreamlit className="h-9 w-9" aria-hidden />,
    points: [
      "Builds interactive data science and machine learning applications",
      "Turns Python scripts and ML models into usable web apps",
    ],
  },
  {
    name: "Machine Learning",
    node: <LuBrainCircuit className="h-9 w-9" aria-hidden />,
    points: [
      "Develops predictive models using supervised and unsupervised learning",
      "Applies algorithms to discover patterns and make predictions",
    ],
  },
  {
    name: "RAG",
    node: <LuBot className="h-9 w-9" aria-hidden />,
    points: [
      "Combines information retrieval with generative AI",
      "Uses vector databases and document embeddings for context-aware answers",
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
      "Builds conversational AI assistants and chatbots",
      "Handles user intent, dialogue flows and contextual conversations",
    ],
  },
];

// ---- What I can offer ----
const offers = [
  {
    title: "Data Cleaning & Preprocessing",
    description:
      "Remove unwanted data, handle missing values, eliminate duplicates and prepare raw datasets for analysis and machine learning.",
  },
  {
    title: "Exploratory Data Analysis (EDA)",
    description:
      "Explore datasets using statistical methods, identify patterns, detect outliers and understand relationships between variables.",
  },
  {
    title: "Data Visualization",
    description:
      "Create meaningful charts, graphs and interactive visualizations using Matplotlib and Seaborn to communicate data insights.",
  },
  {
    title: "Feature Engineering",
    description:
      "Select relevant features, transform variables and prepare meaningful inputs to improve machine learning model performance.",
  },
  {
    title: "Machine Learning Model Training",
    description:
      "Train classification and regression models using suitable machine learning algorithms based on the dataset and problem.",
  },
  {
    title: "Model Evaluation & Optimization",
    description:
      "Evaluate model performance using accuracy, precision, recall, F1-score, confusion matrices and other relevant metrics.",
  },
  {
    title: "Statistical Analysis",
    description:
      "Apply statistical techniques, correlation analysis and mathematical methods to identify trends and meaningful relationships.",
  },
  {
    title: "Data Applications & Dashboards",
    description:
      "Build interactive data dashboards and machine learning applications using Python and Streamlit to present insights.",
  },
  {
    title: "AI & RAG Solutions",
    description:
      "Build intelligent applications using document processing, embeddings, vector databases and Retrieval-Augmented Generation.",
  },
  {
    title: "Model Deployment",
    description:
      "Integrate trained machine learning models into applications and deploy them through accessible web interfaces and APIs.",
  },
];

// ---- Past works (placeholders for projects 2 and 3: edit them) ----


const projects: Project[] = [
 
  
  {
    title: "Heart Cardio Check System",
    description: "Heart cardio check system using a GNN and a DenseNet-121 model.",
    image: "/projects/heart/hero.png",
    learnMoreHref: "/projects/heart",
    // liveHref: "#",
  },
  {
    title: "Bank Seva",
    description: "A chatbot that answers questions related to banks,",
    image: "/projects/bankseva/hero.png",
    learnMoreHref: "/projects/Bankseva",
    // liveHref: "#"https://github.com/I-am-prashanth/bankseva,
    code:"/projects/Bankseva"
  },
];

export default function FullStackPage() {


  return (
    <main className="min-h-screen bg-[#F2F2F2]">
      <ServiceHero
  title="DATA SCIENCE"
  subtitle="AI & ML"
  description="Turn raw data into meaningful insights and intelligent solutions. From data cleaning and visualization to machine learning models and AI-powered applications, I build solutions that help transform data into decisions."
  tags={[".data analytics", ".machine learning", ".generative ai"]}
  highlight="Transforming raw data into actionable insights and intelligent applications"
  tech={[
    { name: "Python", Icon: SiPython },
    { name: "Pandas", Icon: SiPandas },
    { name: "Scikit-learn", Icon: SiScikitlearn },
    { name: "Streamlit", Icon: SiStreamlit },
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