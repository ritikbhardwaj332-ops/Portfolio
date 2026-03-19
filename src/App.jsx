import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";

export default function Portfolio() {
  return (
    <div className="bg-gray-950 text-white min-h-screen font-sans">

      <nav className="flex justify-between items-center px-6 py-4 border-b border-gray-800 sticky top-0 bg-gray-950 z-50">


        <h1 className="text-xl font-bold cursor-pointer">
          <a href="#home">Ritik Bhardwaj</a>
        </h1>

        <div className="space-x-6 text-sm hidden md:block">
          {["about", "skills", "projects", "experience", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="relative hover:text-blue-400 transition duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>

      </nav>

      <section id="home" className="flex flex-col md:flex-row items-center justify-between py-20 max-w-7xl mx-auto px-6">


        <div className="md:w-1/2 text-left">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Hi, I'm Ritik Bhardwaj
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 max-w-lg mb-4"
          >
            <span className="text-blue-400 font-medium">
              <Typewriter
                words={[
                  "Web Developer",
                  "MERN Stack Developer",
                  "Node.js Developer",
                  "Backend Developer",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </motion.p>

          <p className="text-gray-500 mb-6">
            I build modern, scalable web applications that deliver real value.
            I love turning ideas into functional and impactful digital products.
            Focused on clean code, performance, and user experience.
            Always learning and growing as a developer.
          </p>

          <div className="flex gap-6">
            <a href="https://github.com/ritikbhardwaj332-ops" target="_blank">
              <FaGithub size={24} className="hover:text-gray-400 transition" />
            </a>
            <a href="https://www.linkedin.com/in/ritik-bhardwaj-803083398/" target="_blank">
              <FaLinkedin size={24} className="hover:text-blue-400 transition" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition shadow-md"
            >
              Download Resume
            </a>
          </div>
        </div>


        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2 mt-10 md:mt-0 flex justify-center"
        >
          <img
            src="/coding.png"
            alt="coding setup"
            className="w-full max-w-md rounded-2xl shadow-lg,w-72 h-72 object-cover rounded-full shadow-[0_0_50px_rgba(255,250,240,0.7)]"
          />
        </motion.div>

      </section>


      <section id="about" className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-20">


        <div className="md:w-1/2 text-left">
          <h3 className="text-3xl font-bold mb-4">About Me</h3>

          <p className="text-gray-400 mb-4">
            I'm a passionate MERN Stack Developer with hands-on experience in building
            scalable web applications, REST APIs, and real-time systems.
          </p>

          <p className="text-gray-400">
            I specialize in Node.js, React, and MongoDB, focusing on performance,
            security, and clean, maintainable code. I love solving real-world problems
            through technology.
          </p>
        </div>


        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
          <img
            src="/profile.jpg"
            alt="Ritik profile"
            className="w-72 h-72 object-cover rounded-full shadow-[0_0_50px_rgba(255,250,240,0.7)]"
          />
        </div>

      </section>


      <section id="skills" className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-blue-400 mb-10">My Tech Stack</h3>

        <div className="flex flex-wrap gap-4">
          {[
            { name: "React.js", color: "bg-gray-800" },
            { name: "Express.js", color: "bg-gray-700" },
            { name: "Node.js", color: "bg-green-600" },
            { name: "JavaScript", color: "bg-yellow-500 text-black" },
            { name: "Java", color: "bg-blue-600" },
            { name: "Postman", color: "bg-orange-500" },
            { name: "MongoDB", color: "bg-green-700" },
            { name: "Git", color: "bg-red-500" },
            { name: "VS Code", color: "bg-blue-500" },
            { name: "GitHub", color: "bg-gray-800" },
            { name: "Cursor AI", color: "bg-cyan-600" },
            { name: "Codex", color: "bg-purple-600" },
            { name: "Github Copilot", color: "bg-blue-500" },

          ].map((tech, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className={`px-5 py-2 rounded-md text-sm font-semibold shadow-md cursor-pointer ${tech.color}`}
            >
              {tech.name}
            </motion.div>
          ))}
        </div>
      </section>


      <section id="projects" className="px-6 py-16 bg-gray-900">
        <h3 className="text-2xl font-semibold text-center mb-10">Projects</h3>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Video Splitter",
              description:
                "Built a video processing tool using FFmpeg that splits large videos into smaller clips with fast and efficient performance.",
              github: "https://github.com/ritikbhardwaj332-ops/Video-Splitter",
            },
            {
              title: "Real-Time Tracker",
              description:
                "Developed a real-time tracking application with Node.js, Express and Socket.io for instant location updates, featuring interactive map visualization using Leaflet and dynamic front-end rendering with EJS.",
              github: "https://github.com/ritikbhardwaj332-ops/Real-Time-Location-Tracker",
            },
            {
              title: "Chat App",
              description:
                "Created a real-time chat application using Socket.io with instant messaging and live user interactions.",
              github: "https://github.com/ritikbhardwaj332-ops/Basic-Chat-App",
            },
            {
              title: "Task-Manager",
              description:
                "Designed a RESTful Task Manager API using Node.js and Express, supporting full CRUD operations for scalable and efficient task handling.",
              github: "https://github.com/ritikbhardwaj332-ops/Task-Manager-Api",
            },
          ].map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 p-6 rounded-2xl shadow-lg"
            >
              <h4 className="font-bold mb-2">{project.title}</h4>
              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>

              {/* GitHub Link */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 text-sm hover:underline"
              >
                View on GitHub →
              </a>
            </motion.div>
          ))}
        </div>
      </section>


      <section id="experience" className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold mb-8">Experience</h3>

        {[
          {
            role: "Node.js Intern",
            description:
              "Worked on backend development using Node.js and Express, building REST APIs, authentication systems, and handling database operations.",
          },
          {
            role: "Full Stack Intern",
            description:
              "Developed full-stack web applications using React, Node.js, and MongoDB, focusing on performance and clean architecture.",
          },
        ].map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h4 className="font-bold">{exp.role}</h4>
            <p className="text-gray-400 text-sm">{exp.description}</p>
          </motion.div>
        ))}
      </section>

      <section id="contact" className="bg-gray-900 text-center py-16 px-6">
        <h3 className="text-2xl font-semibold mb-4">Contact</h3>

        <p className="text-gray-400">ritikbhardwaj332@gmail.com</p>
        <p className="text-gray-400">+91 9355339133</p>


        <p className="text-gray-400 mt-2">📍 Delhi, India</p>
      </section>


      <footer className="text-center py-6 text-gray-500 text-sm">
        © 2026 Ritik Bhardwaj • Delhi, India
      </footer>
    </div>
  );
}
