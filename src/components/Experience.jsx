import React from "react";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Work <span className="text-cyan-400">Experience</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-400 mt-6 text-lg">
            My professional journey as a Frontend Developer.
          </p>
        </div>

        {/* Experience Card */}
        <div className="relative border-l-4 border-cyan-400 pl-10">

          {/* Timeline Dot */}
          <div className="absolute -left-[14px] top-2 w-6 h-6 rounded-full bg-cyan-400 border-4 border-slate-950"></div>

          <div className="bg-slate-800 rounded-2xl p-8 shadow-xl hover:shadow-cyan-500/20 transition duration-300">

            <div className="flex items-center gap-3 mb-4">
              <FaBriefcase className="text-cyan-400 text-2xl" />
              <h3 className="text-3xl font-bold">
                Frontend Developer Intern
              </h3>
            </div>

            <h4 className="text-xl text-cyan-400 font-semibold mb-4">
              Hesper IT Labs Pvt. Ltd.
            </h4>

            <div className="flex flex-wrap gap-6 text-gray-400 mb-6">

              <div className="flex items-center gap-2">
                <FaCalendarAlt />
                <span>January 2026 – June 2026</span>
              </div>

              <div className="flex items-center gap-2">
                <FaMapMarkerAlt />
                <span>Mohali, Punjab</span>
              </div>

            </div>

            <ul className="space-y-4 text-gray-300 leading-7">

              <li>
                ✅ Developed reusable and responsive UI components using
                <span className="text-cyan-400"> React.js</span>.
              </li>

              <li>
                ✅ Integrated REST APIs and handled dynamic data rendering.
              </li>

              <li>
                ✅ Built responsive interfaces using
                <span className="text-cyan-400"> Tailwind CSS</span> and
                <span className="text-cyan-400"> Material UI</span>.
              </li>

              <li>
                ✅ Worked with Git & GitHub for version control and team collaboration.
              </li>

              <li>
                ✅ Participated in code reviews, debugging, and feature development.
              </li>

              <li>
                ✅ Improved problem-solving skills by working on real-world projects
                under project deadlines.
              </li>

            </ul>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;