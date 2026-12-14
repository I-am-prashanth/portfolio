
"use client";

import Link from "next/link";
import {
//   Github,
  Mail,
  ArrowUpRight,
  ArrowUp,
  Heart,
  Camera,
} from "lucide-react";

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.32.47-2.39 1.23-3.23-.12-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.23 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM8.16 18.34H5.2V9h2.96v9.34ZM6.68 7.72a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.16 10.62h-2.96v-4.55c0-1.08-.02-2.47-1.51-2.47-1.51 0-1.74 1.18-1.74 2.39v4.63H9.67V9h2.84v1.28h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.55 1.97 3.55 4.53v5.07Z" />
  </svg>
);

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Q&A", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/I-am-prashanth",
    icon: GithubIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/prashanth-kumar-pathigari-a303112b7/",
    icon: LinkedinIcon,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/",
    icon: Camera,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080808] text-white">

      {/* Background glow */}
      <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 md:px-10">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="#home" className="inline-block">
              <h2 className="text-3xl font-bold tracking-tight">
                Prashanth<span className="text-purple-500">.</span>
              </h2>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              Building digital experiences through clean code,
              thoughtful design, and innovative technology.
              Always learning, always creating.
            </p>

            <a
              href="mailto:your.email@example.com"
              className="mt-6 inline-flex items-center gap-2 text-sm text-white transition-colors hover:text-purple-400"
            >
              <Mail size={17} />
              your.prashanthpathigai@gmail.com
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-white">
              Navigation
            </h3>

            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-all duration-300 hover:pl-2 hover:text-purple-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-white">
              Connect
            </h3>

            <ul className="space-y-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-purple-400"
                    >
                      <Icon size={17} />
                      {social.name}
                      <ArrowUpRight
                        size={14}
                        className="opacity-0 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 sm:flex-row">

          <p className="text-center text-xs text-gray-500">
            © {currentYear} Prashanth. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            Made with <Heart size={13} className="fill-purple-500 text-purple-500" /> by Prashanth
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 hover:border-purple-500 hover:bg-purple-500 hover:text-white"
          >
            <ArrowUp
              size={18}
              className="transition-transform group-hover:-translate-y-1"
            />
          </button>

        </div>
      </div>
    </footer>
  );
}
