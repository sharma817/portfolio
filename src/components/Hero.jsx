import React from "react";
const Hero = () => {
  return (
    <section className="bg-slate-950 text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-4">
              Welcome To My Portfolio
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Hi,
              <br />
              I'm{" "}
              <span className="text-cyan-400">
                Anjali Sharma
              </span>
            </h1>

            <h2 className="text-2xl mt-6 font-semibold text-gray-300">
              Frontend Developer
            </h2>

            <p className="text-gray-400 mt-6 text-lg leading-8 max-w-xl">
              Passionate React Developer with experience in building
              responsive, scalable and user-friendly web applications
              using React, JavaScript, Next.js and Tailwind CSS.
            </p>

            <div className="flex gap-5 mt-10">

              <a
  href="/reactjs.pdf"
  download
  className="bg-cyan-400 hover:bg-cyan-500 text-slate-900 px-8 py-4 rounded-full font-bold transition duration-300 shadow-lg hover:scale-105 inline-block"
>
  Download Resume
</a>

              <button className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-8 py-4 rounded-full font-bold transition duration-300">
                Contact Me
              </button>

            </div>

          </div>

          {/* Right Side */}

          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute -inset-3 rounded-full bg-cyan-400 blur-2xl opacity-30"></div>

              <img
                src="/anjali (2).jpg"
                alt="Anjali Sharma"
                className="relative w-80 h-80 md:w-[420px] md:h-[420px] rounded-full object-cover border-8 border-cyan-400 shadow-2xl hover:scale-105 transition duration-500"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;