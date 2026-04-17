"use client";

import React from "react";
import { motion } from "framer-motion";
import { skill } from "@/types/Skill";
import { containerVariants, fadeUpVariants, cardVariants } from "@/lib/constant";

// bg-[#0b0617]
const About = () => {
  return (
    <section id="About" className="w-full py-14 md:py-20 text-white overflow-hidden">
      <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full flex flex-col gap-8 md:gap-10"
        >
          <motion.div
            variants={fadeUpVariants}
            className="w-full flex flex-col gap-3 md:gap-4"
          >
            <p className="text-[12px] sm:text-sm uppercase tracking-[0.25em] text-[#8750f7]">
              About Me
            </p>

            <h1 className="text-[2rem] sm:text-[2.4rem] md:text-[3rem] lg:text-[3.5rem] font-bold leading-tight">
              Crafting Digital Experiences
            </h1>
          </motion.div>

          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <motion.div variants={fadeUpVariants} className="w-full">
              <p className="text-[0.95rem] sm:text-[1rem] md:text-[1.05rem] leading-7 sm:leading-8 text-gray-300">
                A frontend-focused developer with hands-on experience building
                scalable web applications and interactive user interfaces.
                Skilled in React, Next.js, and modern JavaScript, with a strong
                focus on creating seamless and intuitive user experiences.
                <br />
                <br />
                Experience includes building real-world projects with complex
                features such as authentication systems, real-time data
                handling, and AI-powered applications. Driven by a passion for
                clean, maintainable code and turning complex ideas into
                responsive, high-performing digital products.
                <br />
                <br />
                Continuously learning and improving, with a strong interest in
                modern frontend architecture, performance optimization, and
                building products that deliver real value to users.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="w-full flex flex-col gap-4 sm:gap-5 md:gap-6"
            >
              {skill.map((category) => (
                <motion.div
                  key={category.title}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="w-full border border-[#2a1d45]  p-4 sm:p-5 md:p-6 rounded-md"
                >
                  <h2 className="text-[12px] sm:text-sm uppercase tracking-[0.2em] text-[#8750f7] mb-4">
                    {category.title}
                  </h2>
                  <div className="w-full flex flex-wrap gap-2 sm:gap-3">
                    {category.items.map((item: string) => (
                      <motion.span
                        key={item}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                        className="px-3 sm:px-4 py-2  border border-[#2a1d45] text-gray-200 text-[0.85rem] sm:text-sm rounded-sm hover:border-[#8750f7] hover:text-white transition-all duration-300"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;