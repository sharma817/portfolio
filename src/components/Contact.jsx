import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-400 mt-6 text-lg">
            Have a project or opportunity? Feel free to get in touch.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <div className="space-y-8">

            <div className="bg-slate-800 rounded-2xl p-6 hover:shadow-cyan-500/20 shadow-lg transition">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="font-semibold text-xl">Email</h3>

                  <p className="text-gray-400">
                    anjalisharmamsc720@gmail.com
                  </p>
                </div>

              </div>

            </div>

            <div className="bg-slate-800 rounded-2xl p-6 hover:shadow-cyan-500/20 shadow-lg transition">

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="font-semibold text-xl">Phone</h3>

                  <p className="text-gray-400">
                    +91 8580-638004
                  </p>
                </div>

              </div>

            </div>

            <div className="bg-slate-800 rounded-2xl p-6 hover:shadow-cyan-500/20 shadow-lg transition">

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="font-semibold text-xl">Location</h3>

                  <p className="text-gray-400">
                    Chandigarh, India
                  </p>
                </div>

              </div>

            </div>

            {/* Social Icons */}

            <div className="flex gap-6 mt-8">

              <a
                href="https://github.com/sharma817"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center text-2xl hover:bg-cyan-400 hover:text-slate-900 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/anjali-sharma-36b032251"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center text-2xl hover:bg-cyan-400 hover:text-slate-900 transition"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* Right Side */}

          <div className="bg-slate-800 rounded-2xl p-8 shadow-xl">

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-900 rounded-lg px-5 py-4 outline-none border border-slate-700 focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-900 rounded-lg px-5 py-4 outline-none border border-slate-700 focus:border-cyan-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-slate-900 rounded-lg px-5 py-4 outline-none border border-slate-700 focus:border-cyan-400"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full bg-slate-900 rounded-lg px-5 py-4 outline-none border border-slate-700 focus:border-cyan-400 resize-none"
              ></textarea>

              <button
                className="w-full bg-cyan-400 text-slate-900 py-4 rounded-lg font-bold hover:bg-cyan-500 transition duration-300"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;