
import Navbar from "./components/Navbar";
import SectionObserver from "./SectionObserver";
import Hero from "./components/Hero";
// import Project from "./components/Project";
import Pricing from "./components/Pricing ";
import Contact from "./components/Contact ";
import About from "./components/About ";
import Skills from "./components/Service";
import Footer from "./components/Footer";
import PastWorks from "./skill/full_stack/components/services/PastWorks";
// import QnA from "./components/Pricing ";
import { Project } from "./skill/full_stack/components/services/PastWorks";
import Journey from "./components/Journey";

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



export default function Home() {
  return (
    <>
      <Navbar />
      <SectionObserver />

      <section id="home" className="min-h-screen scroll-mt-24">
        <Hero />
      </section>

      <section id="about" className=" min-h-screen scroll-mt-24">
        <About />
      </section>

      <section id="services" className="min-h-screen scroll-mt-24">
        <Skills />
      </section>

      <section id="Journey" className="min-h-screen scroll-mt-24 sm:pb-50">
        
        <Journey />
      </section>

      <section id="projects" className="min-h-screen scroll-mt-24 sm:pb-50">
        
        <PastWorks projects={projects} />
      </section>

      <section id="QnA" className="min-h-screen scroll-mt-24 sm:pb-100">
        {/* <Pricing /> */}
        <Pricing />
      </section>

      <section id="contact" className="min-h-screen scroll-mt-24">
        <Contact />
      </section>
      <Footer />
    </>
  );
}



// prashanth-pathigari-jbluq4
