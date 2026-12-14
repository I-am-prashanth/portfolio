import Image from "next/image";
import { Space_Grotesk, Bricolage_Grotesque, Rubik, 	Montserrat } from "next/font/google";
import { Manrope } from "next/font/google";
import { FaGithub, FaLinkedin, FaSquareInstagram } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import { LuFileText, LuPhoneCall } from "react-icons/lu";
const nameFont = Space_Grotesk({ subsets: ["latin"] });

const socials = [
  { label: "GitHub", href: "https://github.com/I-am-prashanth", Icon: FaGithub },
  {
    label: "Instagram",
    href: "https://www.instagram.com/Prashanth_mudhiraj_06",
    Icon: FaSquareInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/prashanth-kumar-pathigari-a303112b7/",
    Icon: FaLinkedin,
  },
  { label: "Email", href: "mailto:Prashanthpathigari@example.com", Icon: SiGmail },
];
const font = Manrope({
  subsets: ["latin"],
});
const nameFont1 = Bricolage_Grotesque({ subsets: ["latin"] });
const nameFont2 = Rubik({ subsets: ["latin"] });
const nameFont3 = Montserrat({ subsets: ["latin"] });
const nameFont4 = Rubik({ subsets: ["latin"] });

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-12 px-6 pb-16 pt-12 lg:flex-row lg:justify-between lg:gap-8 lg:px-16"
    >
      {/* ---------- Left: photo + socials ---------- */}
      <div className="flex flex-col items-center gap-4 lg:w-1/2">
        <div className="relative h-64 w-64 overflow-hidden rounded-full bg-[#dfe8ff] sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-[300px] lg:w-[300px]">
          <Image
            src="/profile2.jpg" // put your image in public/profile.png
            alt="Pathigari Prashanth Kumar"
            fill
            sizes="(min-width: 1000px) 300px, 30px"
            className="object-cover"
            priority
          />
        </div>

        <ul className="flex items-center gap-7 rounded-lg bg-white px-6 py-2.5
         
         ring-1 ring-black/5 sm:gap-9">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="block text-[#1f1f1f] transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5]"
              >
                <Icon className="h-7 w-7" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Right: content ---------- */}
      <div className="flex flex-col items-center text-center lg:w-1/2 lg:items-start lg:text-left">
      
        <h1
  className={`${nameFont3.className} text-4xl font-bold uppercase leading-[1.15] text-[#021136] sm:text-5xl lg:text-[40px]`}
>
  Pathigari
  <br />
  Prashanth Kumar
</h1>
        <h2 className={` ${nameFont1.className} mt-1 text-xl font-semibold leading-snug text-[#62748d] sm:text-xl`}>
          AI &amp; Data Science | Full-Stack Development
          <br />
          
        </h2>

        <p className={`${nameFont2.className} mt-4 max-w-xl text-base text-[#696868] sm:text-xl`}>
          Building intelligent applications and modern digital experiences.
        </p>

        {/* Tags */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
          <span className="rounded-full bg-indigo-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/30 ring-1 ring-inset ring-white/10 transition hover:bg-indigo-700">
          {/* <span className="rounded-full border border-indigo-200 bg-white px-3 py-0.5 text-[10px] font-semibold text-indigo-500 shadow-sm"> */}
            UI/UX Designer
          </span>
          {/* <span className="rounded-full bg-indigo-800 px-3 py-0.5 text-[10px] font-semibold text-white shadow-xl"> */}
              <span className="rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 text-[10px] font-semibold text-indigo-500 shadow-sm">

            Data Science
          </span>
          <span className="rounded-full bg-indigo-900 px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-indigo-500/30 ring-1 ring-inset ring-white/10 transition hover:bg-indigo-700">
  ML Engineer
</span>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
          <a
            href="/resume.pdf" // put your resume in public/resume.pdf
            // download
            className="inline-flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2 text-lg text-[#0F172A] shadow-md transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
          >
            View Resume
            <LuFileText className="h-5 w-5" aria-hidden />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-lg bg-[#4F46E5] px-4 py-2 text-lg text-white shadow-lg shadow-indigo-900/30 transition hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
          >
            Contact Me
            <LuPhoneCall className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}