"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { navLinks, socialLinks } from "@/types/Nav";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("About");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["About", "Experience", "Project", "Contact"];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (!el) continue;

        const rect = el.getBoundingClientRect();

        if (rect.top <= 120 && rect.bottom >= 120) {
          setActiveSection(section);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const handleNav = (href: string) => {
    const id = href.replace("/#", "");
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }

    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "bg-[#0f0715]/90 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <div className="flex items-center text-lg font-medium text-white sm:text-xl">
          <ChevronLeft />
          <div className="font-cursive">ridwanAkolade</div>
          <ChevronRight />
        </div>

        <ul className="relative hidden items-center gap-2 rounded-full bg-white/5 p-1 lg:flex">
          {navLinks.map((link, index) => {
            const sectionName = link.href.replace("/#", "");
            const isActive = activeSection === sectionName;
            return (
              <motion.li
                key={link.label}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.08 }}
                className="relative cursor-pointer"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-[#8750f7]"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <button
                  onClick={() => handleNav(link.href)}
                  className={`relative z-10 rounded-full px-4 py-2 text-sm cursor-pointer font-medium transition ${
                    isActive ? "text-white" : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              </motion.li>
            );
          })}
        </ul>
        <div className="hidden items-center gap-3 lg:flex">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-full border border-[#8750f7] p-2.5 transition hover:bg-[#8750f7]"
            >
              <social.icon className="h-4 w-4 text-[#8750f7] group-hover:text-white" />
            </a>
          ))}
          <button
            onClick={() => handleNav("/#Contact")}
            className=" cursor-pointer flex items-center gap-2 rounded-full bg-[#8750f7] px-4 py-2 text-sm text-white hover:shadow-lg"
          >
            Hire me <ArrowUpRight size={18} />
          </button>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer flex h-11 w-11 items-center justify-center rounded-full border border-[#8750f7] text-white lg:hidden"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-[#140c1c] px-4 py-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const sectionName = link.href.replace("/#", "");
                const isActive = activeSection === sectionName;

                return (
                  <button
                    key={link.label}
                    onClick={() => handleNav(link.href)}
                    className={`rounded-xl border px-4 py-3 text-left ${
                      isActive
                        ? "border-[#8750f7] bg-[#8750f7]/15 text-[#8750f7]"
                        : "border-white/10 text-white hover:border-[#8750f7]"
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}