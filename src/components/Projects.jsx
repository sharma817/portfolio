import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Threat Detection System",
    description:
      "An AI-powered platform that detects threats and verifies facts from social media posts using NLP and machine learning.",
    image: "/projects/threat.png",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "Flask",
      "Machine Learning",
      "MongoDB",
    ],
    github: "https://github.com/yourusername/threat-detection",
    demo: "https://your-demo-link.com",
  },
  {
    title: "Homefield IoT",
    description:
      "IoT dashboard for monitoring devices, notifications, and settings with a responsive React interface.",
    image: "/projects/homefield.png",
    technologies: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "REST API",
      "JavaScript",
    ],
    github: "https://github.com/yourusername/homefield",
    demo: "https://your-demo-link.com",
  },
  {
    title: "Tour Website",
    description:
      "A modern travel website built using React and Tailwind CSS with responsive layouts and attractive UI.",
    image: "/projects/tour.png",
    technologies: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "Vite",
    ],
    github: "https://github.com/yourusername/tour-website",
    demo: "https://your-demo-link.com",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-slate-900 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-400 mt-6 text-lg">
            Here are some projects I've worked on during my learning
            journey and internship.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 rounded-2xl overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="h-52 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-7 mb-5">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-cyan-400/20 text-cyan-300 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-lg transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-cyan-400 text-slate-900 hover:bg-cyan-500 px-5 py-3 rounded-lg font-semibold transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;