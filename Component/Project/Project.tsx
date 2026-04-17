"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/types/Project";

export default function RecentWork() {
  const [current, setCurrent] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const updateCardsPerView = () => {
      setCardsPerView(window.innerWidth >= 1024 ? 2 : 1);
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);

    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  const pages = useMemo(() => {
    const grouped = [];
    for (let i = 0; i < projects.length; i += cardsPerView) {
      grouped.push(projects.slice(i, i + cardsPerView));
    }
    return grouped;
  }, [cardsPerView]);

  const totalPages = pages.length;

  useEffect(() => {
    if (current > totalPages - 1) {
      setCurrent(0);
    }
  }, [totalPages, current]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + totalPages) % totalPages);
  };

  useEffect(() => {
    if (isPaused || totalPages <= 1) return;

    autoplayRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalPages);
    }, 3500);

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [isPaused, totalPages]);

  return (
    <section id="Project" className="w-full bg-black py-12 text-white md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col gap-3">
          <p className="text-xs uppercase tracking-[0.25em] text-[#8750f7]">
            Recent Work
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">Selected Projects</h2>

          <p className="max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            A collection of projects I’ve built, from interactive web
            applications to scalable digital solutions.
          </p>
        </div>

        <div
          className="overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {pages.map((page, pageIndex) => (
              <div key={pageIndex} className="min-w-full">
                <div className="grid gap-4 lg:grid-cols-2">
                  {page.map((project) => (
                    <article
                      key={project.id}
                      className="overflow-hidden rounded-xl border border-gray-800 bg-[#0b0d12]"
                    >
                      <div className="relative h-[220px] w-full md:h-[240px]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-col gap-4 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="flex-1 truncate text-lg font-semibold md:text-xl">
                            {project.title}
                          </h3>

                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-700 transition hover:border-[#8750f7] hover:bg-[#8750f7]"
                          >
                            <ArrowUpRight size={16} />
                          </a>
                        </div>

                        <p className="line-clamp-2 text-sm leading-6 text-gray-400">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.tools.slice(0, 4).map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}

                  {cardsPerView === 2 && page.length === 1 && (
                    <div className="hidden lg:block" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {pages.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                className={`h-2.5 rounded-full transition-all ${
                  current === index ? "w-8 bg-[#8750f7]" : "w-2.5 bg-gray-600"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 transition hover:border-[#8750f7] hover:bg-[#8750f7] md:bg-transparent bg-[#8750f7]"
              aria-label="Previous slide"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 transition hover:border-[#8750f7] hover:bg-[#8750f7] md:bg-transparent bg-[#8750f7]"
              aria-label="Next slide"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}