"use client";
import React from "react";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-black border-t border-[#1c1f2b] py-6">
      <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left */}
        <p className="text-gray-400 text-sm text-center md:text-left">
          © 2026 Ridwan Akolade. Built with passion.
        </p>

        {/* Right */}
        <div className="flex items-center gap-6">
          
          <a
            href="https://github.com/RidwanHerkolade"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-gray-400 text-sm hover:text-white transition"
          >
            GitHub <ArrowUpRight size={14} />
          </a>

          <a
            href="https://www.linkedin.com/in/lasisi/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-gray-400 text-sm hover:text-white transition"
          >
            LinkedIn <ArrowUpRight size={14} />
          </a>

          <a
            href="mailto:ridwanakolade@gmail.com"
            className="flex items-center gap-1 text-gray-400 text-sm hover:text-white transition"
          >
            Email <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;