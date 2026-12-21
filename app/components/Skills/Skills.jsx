"use client";

import { useState } from "react";
import { skills } from "@/app/utlis/data";

// how many skills stay visible before the "Show more" control
const VISIBLE_COUNT = 12;

const Skills = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleSkills = showAll ? skills : skills.slice(0, VISIBLE_COUNT);
  const hiddenCount = skills.length - VISIBLE_COUNT;

  return (
    <section id="skills">
      <div className="container mx-auto px-5 py-20">
        <h2 className="text-4xl font-medium border-l-8 px-3 mb-12 border-primary text-white">
          Skills
        </h2>

        <div id="skills-grid" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {visibleSkills.map((skill) => (
            <div
              key={skill?.name}
              className="
                group
                rounded-2xl
                border
                border-white/10
                bg-white/[0.03]
                p-5
                transition-all
                duration-300
                hover:border-primary
                hover:-translate-y-2
                hover:shadow-xl
                hover:shadow-primary/10
              "
            >
              <div className="text-4xl mb-4">{skill.icon}</div>

              <h3 className="text-white text-lg font-semibold">{skill.name}</h3>

              <p className="text-gray-400 text-sm mt-1">{skill.category}</p>
            </div>
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              aria-controls="skills-grid"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-white font-medium transition-all duration-300 hover:border-primary hover:text-primary"
            >
              {showAll ? "Show less" : `Show more (${hiddenCount})`}
              <span
                aria-hidden="true"
                className={`transition-transform duration-300 ${
                  showAll ? "rotate-180" : ""
                }`}
              >
                ▾
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
