
"use client";
import Image from "next/image";
import { silkscreen } from "../fonts";
import {
  FaHome,
  FaPhoneAlt,
  FaQuestionCircle,
  FaRupeeSign,
  FaUserCircle,
  FaRoute,
  FaUser,
  FaBriefcase,
  FaGraduationCap,
} from "react-icons/fa";
import { FaScrewdriverWrench } from "react-icons/fa6";
import { BsBoxSeam } from "react-icons/bs";
import { useNavStore } from "../store/useNavStore";
import { useEffect, useState } from "react";



const navItems = [
  { name: "Home", id: "home", icon: <FaHome /> },
  { name: "About Me", id: "about", icon: <FaUser /> },
  { name: "Services", id: "services", icon: <FaScrewdriverWrench /> },
  { name: "Journey", id: "Journey", icon: <FaGraduationCap /> },
  { name: "Projects", id: "projects", icon: <BsBoxSeam /> },
  // { name: "Pricing", id: "pricing", icon: <FaRupeeSign /> },
  { name: "QnA", id: "QnA", icon: <FaQuestionCircle /> },
  { name: "Contact", id: "contact", icon: <FaPhoneAlt /> },
  
  
];

export default function Navbar() {
  const active = useNavStore((state) => state.activeSection);
  const setActive = useNavStore((state) => state.setActiveSection);
  const [showLabels, setShowLabels] = useState(false);
  
useEffect(() => {
  let timeout: ReturnType<typeof setTimeout>;

  const handleScroll = () => {
    setShowLabels(true);

    clearTimeout(timeout);

    timeout = setTimeout(() => {
      setShowLabels(false);
    }, 1000);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
    clearTimeout(timeout);
  };
}, []);

  return (
    <nav
      className="
        fixed top-5 left-1/2 -translate-x-1/2
        z-50 flex w-fit items-center
        gap-1 sm:gap-2 md:gap-3
        rounded-full bg-white/20 backdrop-blur-md
        px-2 py-2 sm:px-3 sm:py-1 md:px-4 md:py-3
        shadow-xl border border-white/20
      "
    >
      <><div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2  sm:h-9 sm:w-9">
          <Image
            src="/logo3.jpeg"
            alt="Prashanth profile"
            fill
            sizes="36px"
            className="object-cover"
          />
        </div></>
      
      {navItems.map((item) => (
        <button
          key={item.name}
          onClick={() => {
            setActive(item.name);

            const section = document.getElementById(item.id);

            section?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
          className={`
            group flex items-center rounded-full
            transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
            ${
              active === item.name
                ? "bg-black text-white"
                : "text-black hover:bg-white/20 hover:shadow-lg"
            }
            px-2 py-2 sm:px-3 sm:py-2 md:px-4 md:py-3
          `}
        >
          {/* Icon */}
          <span className="nav-icon text-sm sm:text-lg md:text-xl">
            {item.icon}
          </span>

          {/* Text - visible only on hover */}
          <span
            className={`
  ${silkscreen.className}
  overflow-hidden whitespace-nowrap uppercase
  transition-all duration-300
  text-[12px] sm:text-[13px] md:text-[15px]
  leading-none tracking-[1px]
  

  ${
    active === item.name && showLabels
      ? "ml-2 sm:ml-3 max-w-[90px] sm:max-w-[120px] md:max-w-[170px] opacity-100"
      : "ml-0 max-w-0 opacity-0"
  }

  group-hover:ml-2
  sm:group-hover:ml-3
  group-hover:max-w-[90px]
  sm:group-hover:max-w-[120px]
  md:group-hover:max-w-[170px]
  group-hover:opacity-100
`}
          >
            {item.name}
          </span>
        </button>
      ))}
    </nav>
  );
}
