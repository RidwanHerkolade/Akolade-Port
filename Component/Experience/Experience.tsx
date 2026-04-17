"use client";

import React, { useState } from "react";
import { Calendar } from "lucide-react";
import { experienceData } from "@/types/Experience";
import { educationData } from "@/types/Experience";

const ExperienceTabs = () => {
  const [activeTab, setActiveTab] = useState<"experience" | "education">(
    "experience"
  );

  const data = activeTab === "experience" ? experienceData : educationData;
  return (
    <section id="Experience" className="w-full bg-black py-16 text-white md:py-20">
      <div className="flex w-full flex-col gap-10 px-5 sm:px-6 md:px-10 lg:px-16">

        {/* Tabs */}
        <div className="flex w-full justify-center">
          <div className="flex rounded-full bg-[#1a112d] p-1">
            <button
              onClick={() => setActiveTab("experience")}
              className={`rounded-full px-6 cursor-pointer py-2 text-sm transition ${
                activeTab === "experience"
                  ? "bg-[#8750f7] text-white "
                  : "text-gray-400"
              }`}
            >
              Experiences
            </button>

            <button
              onClick={() => setActiveTab("education")}
              className={`rounded-full cursor-pointer px-6 py-2 text-sm transition ${
                activeTab === "education"
                  ? "bg-[#8750f7] text-white"
                  : "text-gray-400"
              }`}
            >
              Education
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex w-full flex-col gap-8 rounded-[20px] border border-[#1c1f2b] p-5 md:p-8">
          {data.map((item, index) => (
            <div key={index} className="flex w-full flex-col gap-4">

              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
                <div className="flex flex-col gap-1">
                  <h3 className="text-[1.3rem] font-semibold uppercase md:text-[1.5rem]">
                    {item.role}
                  </h3>

                  <p className="text-sm uppercase tracking-wide text-[#8750f7]">
                    {item.company}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar size={16} />
                  <span>{item.date}</span>
                </div>
              </div>

              {Array.isArray(item.desc) ? (
                <ul className="space-y-2 max-w-[700px]">
                  {item.desc.map((itemIndex, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-[0.95rem] leading-7 text-gray-400"
                    >
                      <span className="mt-[6px] h-1.5 w-1.5 flex items-center justify-center rounded-full bg-[#8750f7]" />
                      {itemIndex}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400 text-[0.95rem] leading-7 max-w-[700px]">
                  {item.desc}
                </p>
              )}

              {index !== data.length - 1 && (
                <div className="h-px w-full bg-[#1c1f2b]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ExperienceTabs;