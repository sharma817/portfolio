import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>
            <img
              src="/anjali (2).jpg"
              alt="Anjali Sharma"
              className="rounded-3xl shadow-2xl border-4 border-cyan-400 hover:scale-105 duration-300"
            />
          </div>

          {/* Right Side */}
          <div>

            <h3 className="text-3xl font-bold mb-6">
              Frontend Developer
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              Hello! I'm{" "}
              <span className="text-cyan-400 font-semibold">
                Anjali Sharma
              </span>
              , a passionate Frontend Developer with experience in building
              responsive and user-friendly web applications using
              React.js, JavaScript, HTML, CSS, Tailwind CSS,
              Material UI, and Next.js.
            </p>

            <p className="text-gray-300 leading-8 text-lg mt-6">
              I recently completed my internship at
              <span className="text-cyan-400 font-semibold">
                {" "}Hesper IT Labs Pvt. Ltd.
              </span>
              , where I worked on real-world React applications,
              integrated REST APIs, collaborated with teams,
              and delivered responsive interfaces.
            </p>

            {/* Cards */}

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div className="bg-slate-800 rounded-xl p-6 text-center hover:bg-cyan-400 hover:text-slate-900 duration-300 shadow-lg">

                <h1 className="text-4xl font-bold">
                  6+
                </h1>

                <p className="mt-2 font-medium">
                  Months Experience
                </p>

              </div>

              <div className="bg-slate-800 rounded-xl p-6 text-center hover:bg-cyan-400 hover:text-slate-900 duration-300 shadow-lg">

                <h1 className="text-4xl font-bold">
                  5+
                </h1>

                <p className="mt-2 font-medium">
                  Projects Completed
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;