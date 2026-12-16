
import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Components/Navbar.jsx'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { VscVscode } from "react-icons/vsc";
import { FaCheckCircle } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import {
  SiReact,
  SiHtml5,
  SiTailwindcss,
  SiJavascript,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiVercel
} from 'react-icons/si'

import { FaCss3Alt } from 'react-icons/fa'

function App() {

  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${darkMode
        ? "bg-[#101116] text-white"
        : "bg-gray-100 text-gray-900"
        }`}
    >
      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <main id="home" className="min-h-screen">

        <section className="max-w-7xl mx-auto px-6 md:pl-16 lg:pl-24 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* Left Hero Content */}
          <div className="space-y-6">

            <p className="text-[#A5A0FF] text-lg font-medium">
              Hello, I'm
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Imtiyaz Mondal
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-[#A5A0FF]">
              Frontend Developer
            </h2>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
              I'm a passionate Frontend Developer and pursuing 4th year Computer Science & Engineering student who loves creating modern, responsive, and user-friendly web applications.

              I have experience with HTML, CSS, JavaScript, React.js, and Tailwind CSS, along with Git, GitHub, and Vercel. I enjoy transforming creative ideas into attractive digital experiences through clean code and thoughtful design.

              I've built projects like a Currency Converter, Tic Tac Toe, and Amazon Clone, which have helped me strengthen my development skills and practical knowledge.

              I'm always eager to learn new technologies, solve problems, and improve my abilities. My goal is to become a skilled Frontend Developer and build meaningful digital experiences that combine creativity, functionality, and simplicity.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">

              <a
                href="/resume.pdf"
                download
                className="px-6 py-3 rounded-lg bg-[#A5A0FF] text-[#101116] font-semibold hover:bg-[#9189f5] transition duration-300"
              >
                Download My Resume
              </a>

              {/* GitHub Button */}
              <a
                href="https://github.com/ImtiyazMondal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-lg border border-[#A5A0FF] text-[#A5A0FF] hover:bg-[#A5A0FF] hover:text-[#101116] transition duration-300"
                aria-label="GitHub"
              >
                <FaGithub size={23} />
              </a>

              {/* LinkedIn Button */}
              <a
                href="https://www.linkedin.com/in/imtiyaz07"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-lg border border-[#A5A0FF] text-[#A5A0FF] hover:bg-[#A5A0FF] hover:text-[#101116] transition duration-300"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={23} />
              </a>

            </div>

          </div>

          {/* Right Profile Image */}
          <div className="flex justify-center md:justify-end md:pr-8">

            <div className="relative w-64 h-72 md:w-80 md:h-[380px]">

              {/* Background Decoration */}
              <div className="absolute inset-0 bg-[#A5A0FF]/20 rounded-3xl rotate-6"></div>

              {/* Profile Image */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border border-[#A5A0FF]/30">
                <img
                  src={heroImg}
                  alt="Imtiyaz Mondal - Frontend Developer"
                  className="w-full h-full object-cover"
                />
              </div>

            </div>

          </div>

        </section>

        {/*-------------------------- Skills Section -----------------------------*/}


        <section id="skills" className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 py-20">

          <div className="text-center mb-12">
            <p className="text-[#A5A0FF] font-medium mb-2">
              WHAT I WORK WITH
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              My Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Frontend */}
            <div className={`rounded-3xl border p-6 md:p-8 ${darkMode
              ? "bg-[#191A23] border-cyan-900/50"
              : "bg-white border-gray-200 shadow-sm"
              }`}>
              <div className="flex items-center gap-3 mb-7">
                <SiReact className="text-cyan-400 text-xl" />
                <h3 className="text-xl font-bold">Frontend</h3>
                <span className="text-xs text-gray-400">04</span>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  { name: "React", icon: SiReact },
                  { name: "HTML5", icon: SiHtml5 },
                  { name: "CSS3", icon: FaCss3Alt },
                  { name: "Tailwind CSS", icon: SiTailwindcss }
                ].map((skill) => (
                  <div key={skill.name}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl border border-gray-500/30 hover:border-cyan-400 transition duration-300">
                    <skill.icon className="text-cyan-400 text-xl" />
                    <span className="font-semibold">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className={`rounded-3xl border p-6 md:p-8 ${darkMode
              ? "bg-[#191A23] border-purple-900/50"
              : "bg-white border-gray-200 shadow-sm"
              }`}>
              <div className="flex items-center gap-3 mb-7">
                <SiJavascript className="text-purple-400 text-xl" />
                <h3 className="text-xl font-bold">Languages</h3>
                <span className="text-xs text-gray-400">02</span>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  { name: "JavaScript", icon: SiJavascript },
                  { name: "C++", icon: SiCplusplus }
                ].map((skill) => (
                  <div key={skill.name}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl border border-gray-500/30 hover:border-purple-400 transition duration-300">
                    <skill.icon className="text-purple-400 text-xl" />
                    <span className="font-semibold">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Platforms */}
            <div className={`rounded-3xl border p-6 md:p-8 md:col-span-2 ${darkMode
              ? "bg-[#191A23] border-purple-900/50"
              : "bg-white border-gray-200 shadow-sm"
              }`}>
              <div className="flex items-center gap-3 mb-7">
                <SiGithub className="text-purple-400 text-xl" />
                <h3 className="text-xl font-bold">Tools & Platforms</h3>
                <span className="text-xs text-gray-400">04</span>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  { name: "Git", icon: SiGit },
                  { name: "GitHub", icon: SiGithub },
                  { name: "GitHub Copilot", icon: SiGithub },
                  { name: "Vercel", icon: SiVercel },
                  { name: "Vs code", icon: VscVscode }
                ].map((skill) => (
                  <div key={skill.name}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl border border-gray-500/30 hover:border-purple-400 transition duration-300">
                    <skill.icon className="text-purple-400 text-xl" />
                    <span className="font-semibold">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/*-------------------------- Projects Section -----------------------------*/}



        <section
          id="projects"
          className={`py-20 px-6 ${darkMode ? "bg-[#101116] text-white" : "bg-gray-50 text-gray-900"
            }`}
        >
          <div className="max-w-6xl mx-auto">

            <div className="text-center mb-14">
              <p className="text-sm tracking-[4px] text-[#A5A0FF] font-semibold">
                MY RECENT WORK
              </p>
              <h2 className="text-4xl font-bold mt-3">
                Featured Projects
              </h2>
              <p className="mt-4 text-gray-400">
                Some projects I've built while learning and exploring frontend development.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

              {/* Currency Converter */}
              <div className={`rounded-2xl overflow-hidden border transition duration-300 hover:-translate-y-2 ${darkMode ? "bg-[#191a23] border-gray-800" : "bg-white border-gray-200"
                }`}>
                <div className="h-44 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <span className="text-5xl">💱</span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">Currency Converter</h3>
                  <p className="text-sm text-gray-400 leading-6 mb-5">
                    A currency conversion application that allows users to convert
                    between different currencies using exchange-rate data.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {["HTML", "CSS", "JavaScript", "API"].map((tech) => (
                      <span key={tech} className="text-xs px-3 py-1 rounded-full bg-[#A5A0FF]/10 text-[#A5A0FF]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://currencyconverter-lovat.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center bg-[#A5A0FF] text-black font-semibold py-2.5 rounded-lg hover:bg-[#918aff] transition"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </div>

              {/* Amazon Clone */}
              <div className={`rounded-2xl overflow-hidden border transition duration-300 hover:-translate-y-2 ${darkMode ? "bg-[#191a23] border-gray-800" : "bg-white border-gray-200"
                }`}>
                <div className="h-44 bg-gradient-to-br from-orange-400 to-yellow-600 flex items-center justify-center">
                  <span className="text-5xl">🛒</span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">Amazon Clone</h3>
                  <p className="text-sm text-gray-400 leading-6 mb-5">
                    An Amazon-inspired frontend project designed to recreate
                    an online shopping interface.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {["HTML", "CSS", "JavaScript"].map((tech) => (
                      <span key={tech} className="text-xs px-3 py-1 rounded-full bg-[#A5A0FF]/10 text-[#A5A0FF]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://amazonclone-self-pi.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center bg-[#A5A0FF] text-black font-semibold py-2.5 rounded-lg hover:bg-[#918aff] transition"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </div>

              {/* Tic Tac Toe */}
              <div className={`rounded-2xl overflow-hidden border transition duration-300 hover:-translate-y-2 ${darkMode ? "bg-[#191a23] border-gray-800" : "bg-white border-gray-200"
                }`}>
                <div className="h-44 bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                  <span className="text-5xl font-bold text-white">X O</span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">Tic Tac Toe</h3>
                  <p className="text-sm text-gray-400 leading-6 mb-5">
                    A classic two-player Tic Tac Toe game with interactive
                    gameplay and a simple, user-friendly interface.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {["HTML", "CSS", "JavaScript"].map((tech) => (
                      <span key={tech} className="text-xs px-3 py-1 rounded-full bg-[#A5A0FF]/10 text-[#A5A0FF]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://tic-tac-toe-eta-eight-52.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center bg-[#A5A0FF] text-black font-semibold py-2.5 rounded-lg hover:bg-[#918aff] transition"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* --------------------------Education Section ------------------------*/}


        {/* Education Section */}
        <section
          id="education"
          className={`py-20 px-6 ${darkMode ? "bg-[#101116] text-white" : "bg-[#f5f5f7] text-gray-900"
            }`}
        >
          <div className="max-w-6xl mx-auto">

            <div className="text-center mb-10">
              <p className="text-sm tracking-[4px] text-[#A5A0FF] font-semibold">
                MY QUALIFICATIONS
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Education
              </h2>
            </div>

            {/* Apple Style Card */}
            <div
              className={`w-full md:w-[70%] mx-auto rounded-[28px] p-7 md:p-9
      border shadow-xl transition-all duration-300 hover:-translate-y-1
      ${darkMode
                  ? "bg-[#1c1c22]/90 border-white/10 shadow-black/20"
                  : "bg-white/90 border-white shadow-gray-200/70"
                }`}
            >

              <div className="space-y-7">

                {/* Graduation */}
                <div className="flex gap-4 items-start">
                  <FaCheckCircle className="text-[#A5A0FF] text-xl mt-1 shrink-0" />

                  <div>
                    <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                      B.Tech in Computer Science & Engineering
                    </h3>

                    <p className="text-[#A5A0FF] mt-1 font-medium">
                      Greater Kolkata College Of Engineering & Management ,MAKAUT
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      3rd Year | CGPA: 7.74/10
                    </p>
                  </div>
                </div>

                <div className={`h-px ${darkMode ? "bg-white/10" : "bg-gray-200"
                  }`} />

                {/* Secondary */}
                <div className="flex gap-4 items-start">
                  <FaCheckCircle className="text-[#A5A0FF] text-xl mt-1 shrink-0" />

                  <div>
                    <h3 className="font-semibold text-base md:text-lg">
                      Secondary Education
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">
                      WBBSE (2021) · Marks: 80%
                    </p>
                  </div>
                </div>

                <div className={`h-px ${darkMode ? "bg-white/10" : "bg-gray-200"
                  }`} />

                {/* Higher Secondary */}
                <div className="flex gap-4 items-start">
                  <FaCheckCircle className="text-[#A5A0FF] text-xl mt-1 shrink-0" />

                  <div>
                    <h3 className="font-semibold text-base md:text-lg">
                      Higher Secondary Education
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">
                      WBCHSE (2023) · Marks: 63.5%
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>


        {/* Contact Section */}



        {/* Contact Section */}
        <section
          id="contact"
          className={`py-16 px-6 ${darkMode ? "bg-[#101116] text-white" : "bg-[#f5f5f7] text-gray-900"
            }`}
        >
          <div className="max-w-6xl mx-auto">

            {/* Section Heading */}
            <div className="text-center mb-8">
              <p className="text-sm tracking-[4px] text-[#A5A0FF] font-semibold">
                GET IN TOUCH
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">
                Contact Me
              </h2>
            </div>

            {/* Contact Card */}
            <div
              className={`w-full md:w-[70%] mx-auto rounded-[28px] p-5 md:p-6
        border shadow-xl transition-all duration-300
        ${darkMode
                  ? "bg-[#1c1c22] border-white/10 shadow-black/20"
                  : "bg-white border-gray-200 shadow-gray-200/70"
                }`}
            >

              {/* Introduction */}
              <div className="mb-4">
                <p className="text-xs tracking-[3px] text-[#A5A0FF] font-semibold mb-2">
                  LET'S TALK
                </p>

                <h3 className="text-xl md:text-2xl font-bold mb-2">
                  Have something in mind?
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed">
                  Have a project, an opportunity, or just want to say hello?
                  I'm always available to connect and discuss new ideas.
                  Feel free to drop me a message!
                </p>
              </div>

              {/* Contact Form */}
              <form
                action="mailto:mondalimtiyaz125@gmail.com"
                method="POST"
                encType="text/plain"
                className="w-full space-y-3 text-left"
              >

                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Your name
                  </label>

                  <input
                    type="text"
                    name="Name"
                    placeholder="How should I call you?"
                    required
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none transition
              ${darkMode
                        ? "bg-[#111216] border-gray-700 text-white placeholder-gray-500 focus:border-[#A5A0FF]"
                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#A5A0FF]"
                      }`}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email address
                  </label>

                  <input
                    type="email"
                    name="Email"
                    placeholder="you@example.com"
                    required
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none transition
              ${darkMode
                        ? "bg-[#111216] border-gray-700 text-white placeholder-gray-500 focus:border-[#A5A0FF]"
                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#A5A0FF]"
                      }`}
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    What's on your mind?
                  </label>

                  <textarea
                    name="Message"
                    rows="2"
                    placeholder="Tell me a little about your idea..."
                    required
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none resize-none transition
              ${darkMode
                        ? "bg-[#111216] border-gray-700 text-white placeholder-gray-500 focus:border-[#A5A0FF]"
                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#A5A0FF]"
                      }`}
                  />
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#A5A0FF] text-gray-950 font-semibold hover:bg-[#918aff] transition duration-300"
                >
                  Send Message <FaEnvelope className="inline ml-2" />
                </button>

              </form>
            </div>
          </div>
        </section>

      </main>



      {/* Footer */}
      <footer
        className={`border-t px-6 py-8 text-center ${darkMode
          ? "bg-[#101116] border-gray-800 text-gray-400"
          : "bg-[#f5f5f7] border-gray-200 text-gray-500"
          }`}
      >
        <h3 className="text-xl font-bold text-[#A5A0FF] mb-2">
          Imtiyaz Mondal
        </h3>

        <p className="text-sm mb-4">
          Frontend Developer | Building ideas into reality.
        </p>

        <div className="flex justify-center gap-5 mb-5">
          <a
            href="https://github.com/ImtiyazMondal"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#A5A0FF] transition"
          >
            <FaGithub size={21} />
          </a>

          <a
            href="https://www.linkedin.com/in/imtiyaz07"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#A5A0FF] transition"
          >
            <FaLinkedin size={21} />
          </a>
        </div>

        <div className="border-t border-gray-700/30 pt-5">
          <p className="text-xs">
            © {new Date().getFullYear()} Imtiyaz Mondal. All rights reserved.
          </p>
          <p className="text-xs mt-2">
            Designed & Built with React and Tailwind CSS.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;
