import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-700 text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Section */}

        <div className="grid md:grid-cols-3 gap-10">

          {/* Left */}

          <div>
            <h2 className="text-3xl font-bold text-cyan-400">
              Anjali Sharma
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              Frontend Developer passionate about creating
              responsive, user-friendly and modern web
              applications using React and Next.js.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <a href="#about" className="hover:text-cyan-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="hover:text-cyan-400 transition">
                  Skills
                </a>
              </li>

              <li>
                <a href="#projects" className="hover:text-cyan-400 transition">
                  Projects
                </a>
              </li>

              <li>
                <a href="#experience" className="hover:text-cyan-400 transition">
                  Experience
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-cyan-400 transition">
                  Contact
                </a>
              </li>

            </ul>
          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Follow Me
            </h3>

            <div className="flex gap-5">

              <a
                href="https://github.com/sharma817"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-400 hover:text-slate-900 transition"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://linkedin.com/in/anjali-sharma-36b032251"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-400 hover:text-slate-900 transition"
              >
                <FaLinkedin size={22} />
              </a>

              <a
                href="https://instagram.com/sharma.740193"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-400 hover:text-slate-900 transition"
              >
                <FaInstagram size={22} />
              </a>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="border-t border-slate-700 my-10"></div>

        {/* Bottom */}

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-gray-400 text-center">
            © {new Date().getFullYear()}{" "}
            <span className="text-cyan-400 font-semibold">
              Anjali Sharma
            </span>
            . All Rights Reserved.
          </p>

          <a
            href="#"
            className="w-12 h-12 rounded-full bg-cyan-400 text-slate-900 flex items-center justify-center hover:scale-110 transition"
          >
            <FaArrowUp />
          </a>

        </div>

      </div>

    </footer>
  );
};

export default Footer;