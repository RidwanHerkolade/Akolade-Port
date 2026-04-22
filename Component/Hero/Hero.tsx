"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

const Hero = () => {
  return (
    <section className="flex min-h-[calc(100vh-4rem)] w-full items-center px-4 py-8 text-white sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-16 lg:py-0">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 flex flex-col justify-center lg:order-1">
            <p className="mb-3 text-sm font-bold text-white sm:text-base md:mb-4 md:text-lg lg:mb-6 lg:text-2xl">
              Hi There, I'm Ridwan Akolade
            </p>

            <h1 className="mb-4 text-[2rem] font-bold leading-[1.1] sm:text-[2.5rem] md:text-[3rem] lg:mb-6 lg:text-[4rem]">
              <span className="font-sora text-[#8750f7]">Web Developer</span>
            </h1>

            <p className="mb-6 max-w-[680px] text-sm leading-7 text-gray-300 sm:text-base sm:leading-8 md:mb-8 md:max-w-[720px] md:text-[1.02rem] md:leading-8 lg:mb-10 lg:text-lg lg:leading-9">
              I break down complex user experience challenges into simple,
              intuitive solutions. Focused on clarity, usability, and
              scalability, delivering seamless mobile and web applications that
              solve real problems and connect naturally with users.
            </p>

            <div className="flex w-full flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="/img/ridwanAkolade_frontEnd.pdf"
                target="_blank"
                download="ridwanAkolade_frontEnd.pdf"
                className="inline-flex min-w-[160px] items-center justify-center gap-2 rounded-full border border-[#8750f7] px-5 py-3 text-sm font-medium text-[#8750f7] transition-all duration-300 hover:bg-[#8750f7] hover:text-white sm:px-6 sm:text-base md:px-7 md:py-3.5"
              >
                Download CV
                <Download size={18} />
              </a>
            </div>
          </div>

          <div className="order-1 flex w-full justify-center lg:order-2 lg:justify-end">
            <div className="relative w-full max-w-[240px] sm:max-w-[300px] md:max-w-[380px] lg:max-w-[460px] xl:max-w-[500px]">
              <div className="absolute inset-0 rounded-[1.8rem] bg-[#8750f7]/20 blur-3xl sm:rounded-[2rem]" />

              <motion.div
                initial={{ rotate: 4 }}
                whileHover={{ rotate: 0, y: -8 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="relative overflow-hidden rounded-[1.5rem] border border-[#8750f7] bg-[#140d25] sm:rounded-[1.8rem] md:rounded-[2rem]"
              >
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0b0617]/40 to-transparent" />
                <Image
                  src="/img/pp.jpg"
                  alt="Ridwan Akolade"
                  width={400}
                  height={500}
                  priority
                  className="h-auto w-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;