import React from "react";
import {
  FaGraduationCap,
  FaUniversity,
  FaCalendarAlt,
  FaAward,
} from "react-icons/fa";

const Education = () => {
  return (
    <section
      id="education"
      className="bg-slate-900 text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Education</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-400 mt-6 text-lg">
            My academic journey that built a strong foundation in Computer Science.
          </p>
        </div>

        {/* Education Card */}
        <div className="bg-slate-800 rounded-2xl shadow-xl hover:shadow-cyan-500/20 transition duration-300 overflow-hidden">

          {/* Top Border */}
          <div className="h-2 bg-cyan-400"></div>

          <div className="p-8">

            <div className="flex items-center gap-4 mb-6">
              <div className="bg-cyan-400 p-4 rounded-full">
                <FaGraduationCap className="text-slate-900 text-3xl" />
              </div>

              <div>
                <h3 className="text-3xl font-bold">
                  Bachelor of Technology (B.Tech)
                </h3>

                <p className="text-cyan-400 text-lg">
                  Computer Science & Engineering
                </p>
              </div>
            </div>

            {/* Details */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">

              <div className="bg-slate-700 p-5 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <FaUniversity className="text-cyan-400" />
                  <h4 className="font-semibold">College</h4>
                </div>

                <p className="text-gray-300">
                  Guru Nanak Dev Engineering College,
                  Ludhiana
                </p>
              </div>

              <div className="bg-slate-700 p-5 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <FaCalendarAlt className="text-cyan-400" />
                  <h4 className="font-semibold">Duration</h4>
                </div>

                <p className="text-gray-300">
                  2022 - 2026
                </p>
              </div>

              <div className="bg-slate-700 p-5 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <FaAward className="text-cyan-400" />
                  <h4 className="font-semibold">CGPA</h4>
                </div>

                <p className="text-gray-300">
                  8.2 / 10
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;