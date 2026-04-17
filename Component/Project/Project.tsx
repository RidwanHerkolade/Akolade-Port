"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { projects } from "@/types/Project";
import { containerVariants } from "@/lib/constant";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";

const RecentWork = () => {
  return (
    <section
      id="Project"
      className="w-full overflow-hidden bg-black py-12 text-white sm:py-14 md:py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex w-full flex-col gap-8 md:gap-10"
        >
          <div className="flex w-full max-w-3xl flex-col gap-3 text-center lg:text-left md:gap-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#8750f7] sm:text-xs md:text-sm">
              Recent Work
            </p>

            <h2 className="text-[1.9rem] font-bold leading-tight sm:text-[2.3rem] md:text-[2.8rem] lg:text-[3.5rem]">
              Selected Projects
            </h2>

            <p className="text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 md:text-lg md:leading-8">
              A collection of projects I’ve built, from interactive web
              applications to scalable digital solutions.
            </p>
          </div>

          <div className="recent-work-slider w-full">
            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView={1}
              spaceBetween={16}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{ clickable: true }}
              loop={projects.length > 2}
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 16 },
                640: { slidesPerView: 1, spaceBetween: 18 },
                768: { slidesPerView: 1, spaceBetween: 20 },
                1024: { slidesPerView: 2, spaceBetween: 24 },
                1280: { slidesPerView: 2, spaceBetween: 28 },
              }}
              className="!overflow-visible"
            >
              {projects.map((project) => (
                <SwiperSlide key={project.id} className="!h-auto">
                  <article className="flex h-[100%] min-h-[560px] w-full flex-col overflow-hidden rounded-[18px] border border-[#1c1f2b] bg-[#05070b] sm:min-h-[590px] sm:rounded-[20px] md:min-h-[620px] md:rounded-[24px] lg:min-h-[650px]">
                    <div className="w-full p-3 sm:p-4">
                      <div className="relative h-[220px] w-full overflow-hidden rounded-[14px] sm:h-[250px] sm:rounded-[16px] md:h-[270px] lg:h-[290px] xl:h-[320px]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1023px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-6 px-4 pb-5 sm:px-5 md:px-6 md:pb-6">
                      <div className="flex flex-col gap-4 sm:gap-5">
                        <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="min-w-0 flex-1">
                            <h3 className="mb-2 text-[1.25rem] font-bold leading-tight sm:text-[1.5rem] md:text-[1.7rem] lg:text-[1.9rem]">
                              {project.title}
                            </h3>

                            <p className="text-sm leading-7 text-gray-400 sm:text-[0.98rem] sm:leading-7 md:text-base md:leading-8">
                              {project.description}
                            </p>
                          </div>

                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-11 w-11 shrink-0 items-center justify-center self-start rounded-full border border-[#232336] text-white transition-all duration-300 hover:border-[#8750f7] hover:bg-[#8750f7] sm:h-12 sm:w-12 md:h-14 md:w-14"
                          >
                            <ArrowUpRight size={20} className="sm:hidden" />
                            <ArrowUpRight
                              size={22}
                              className="hidden sm:block md:hidden"
                            />
                            <ArrowUpRight
                              size={24}
                              className="hidden md:block"
                            />
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="shrink-0 rounded-full border border-[#232336] bg-[#0f0f1a] px-3 py-1.5 text-[0.75rem] text-gray-300 transition-all duration-300 hover:border-[#8750f7] hover:text-white sm:text-[0.8rem] md:text-[0.85rem]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RecentWork;