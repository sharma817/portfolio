import React from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiNextdotjs,
  SiMui,
  SiRedux,
  SiPostman,
  SiMysql,
  SiMongodb,
} from "react-icons/si";

const skills = [
  {
    name: "React",
    icon: <FaReact className="text-sky-400 text-5xl" />,
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="text-white text-5xl" />,
  },
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-yellow-400 text-5xl" />,
  },
  {
    name: "HTML5",
    icon: <FaHtml5 className="text-orange-500 text-5xl" />,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt className="text-blue-500 text-5xl" />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-cyan-400 text-5xl" />,
  },
  {
    name: "Material UI",
    icon: <SiMui className="text-blue-400 text-5xl" />,
  },
  {
    name: "Bootstrap",
    icon: <FaBootstrap className="text-purple-500 text-5xl" />,
  },
  {
    name: "Redux Toolkit",
    icon: <SiRedux className="text-purple-400 text-5xl" />,
  },
 
  {
    name: "Git",
    icon: <FaGitAlt className="text-orange-500 text-5xl" />,
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-white text-5xl" />,
  },
  {
    name: "REST API",
    icon: <SiPostman className="text-orange-400 text-5xl" />,
  },
 
];

const Skills = () => {
  return (
    <section id="skills" className="bg-slate-950 py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-400 mt-6 text-lg">
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300 hover:-translate-y-2 shadow-lg"
            >
              {skill.icon}

              <h3 className="mt-5 text-lg font-semibold text-center">
                {skill.name}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;