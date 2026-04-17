"use client";
import { motion } from "framer-motion";
import { fadeUpVariants } from "@/lib/constant";

const MyWork = () => {
  return (
    <section>
      <div className="px-6 md:px-10 lg:px-16">
        <motion.div
          variants={fadeUpVariants}
          className="w-full flex flex-col gap-3 md:gap-4"
        >
          <p className="text-[12px] sm:text-sm uppercase tracking-[0.25em] text-[#8750f7]">
            Recent Work
          </p>

          <h1 className="text-[2rem] sm:text-[2.4rem] md:text-[3rem] lg:text-[3.5rem] font-bold leading-tight">
            Crafting Digital Experiences
          </h1>
          <p>
            A curated selection of projects I’ve built, spanning modern web
            applications and impactful digital solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default MyWork;
