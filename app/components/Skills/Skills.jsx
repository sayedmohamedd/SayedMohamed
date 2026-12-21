"use client";

import { useState } from "react";
import { skills } from "@/app/utlis/data";

// Real brand marks instead of emoji, so every card reads the same on every
// machine. Tools without a brand mark fall back to a neutral Tabler icon.
import {
  SiTypescript,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiNestjs,
  SiPostgresql,
  SiPrisma,
  SiSupabase,
  SiTailwindcss,
  SiMongodb,
  SiJavascript,
  SiExpress,
  SiJest,
  SiSocketdotio,
  SiRedux,
  SiJsonwebtokens,
  SiMysql,
  SiZod,
  SiGit,
  SiGithub,
  SiVercel,
  SiFramer,
  SiReactquery,
  SiAxios,
  SiHtml5,
  SiCss3,
  SiPython,
  SiFigma,
} from "react-icons/si";
import {
  TbApi,
  TbBrain,
  TbBoxMultiple,
  TbCloudUpload,
  TbCode,
  TbDatabase,
  TbLockAccess,
  TbRobot,
} from "react-icons/tb";

const skillIcons = {
  typescript: SiTypescript,
  nextjs: SiNextdotjs,
  react: SiReact,
  node: SiNodedotjs,
  nestjs: SiNestjs,
  postgresql: SiPostgresql,
  prisma: SiPrisma,
  supabase: SiSupabase,
  rest: TbApi,
  llm: TbRobot,
  rag: TbBrain,
  tailwind: SiTailwindcss,
  mongodb: SiMongodb,
  javascript: SiJavascript,
  express: SiExpress,
  jest: SiJest,
  socketio: SiSocketdotio,
  redux: SiRedux,
  zustand: TbBoxMultiple,
  jwt: SiJsonwebtokens,
  oauth: TbLockAccess,
  mysql: SiMysql,
  typeorm: TbDatabase,
  zod: SiZod,
  cloudinary: TbCloudUpload,
  git: SiGit,
  github: SiGithub,
  vercel: SiVercel,
  framer: SiFramer,
  reactquery: SiReactquery,
  axios: SiAxios,
  html5: SiHtml5,
  css3: SiCss3,
  python: SiPython,
  figma: SiFigma,
};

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
          {visibleSkills.map((skill) => {
            const Icon = skillIcons[skill.icon] || TbCode;

            return (
              <div
                key={skill?.name}
                className="
                  group
                  rounded-2xl
                  border
                  border-white/10
                  bg-dark/70
                  p-5
                  transition-all
                  duration-300
                  hover:border-primary
                  hover:-translate-y-2
                  hover:shadow-xl
                  hover:shadow-primary/10
                "
              >
                <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-primary/15 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon className="text-2xl" />
                </div>

                <h3 className="text-white text-lg font-semibold">
                  {skill.name}
                </h3>

                <p className="text-gray-300 text-sm mt-1">{skill.category}</p>
              </div>
            );
          })}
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
