"use client";

import React from "react";
import { FaGithub } from "react-icons/fa";
import { motion, type Variants } from "framer-motion";

interface Project {
  title: string;
  description: string;
  tech: string[];
  status?: string;
  link?: string;
}

const projects: Project[] = [
  {
    title: "Personal Portfolio",
    description:
      "A sleek and responsive portfolio built with React and TailwindCSS. Features include interactive components and a contact form powered by EmailJS.",
    tech: ["React", "TailwindCSS", "EmailJS"],
    link: "https://1yaz42v.github.io/anujdev-portfolio/",
  },
  {
    title: "Live DDoS Attack Map",
    description:
      "Concept project that visualizes global DDoS attacks in real-time using traffic data from providers and IP classification with ML.",
    tech: ["FastAPI", "React", "Three.js", "AbuseIPDB", "Cloudflare"],
    status: "Currently Working On It",
  },
  {
    title: "Threat Intelligence Dashboard",
    description:
      "A dashboard that aggregates data from Shodan, VirusTotal, and AbuseIPDB to analyze IPs/domains and provide quick security insights.",
    tech: ["FastAPI", "React", "TailwindCSS", "Shodan API", "VirusTotal API"],
    status: "Currently Working On It",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 },
  },
};

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-black text-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        {/* Title with animation */}
        <motion.h2
          className="text-3xl font-bold text-[#7ADAA5] mb-10 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          Projects
        </motion.h2>

        {/* Projects Grid with animation */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="border-2 border-[#7ADAA5] rounded-xl p-6 bg-black hover:scale-105 hover:shadow-lg transition-transform"
              variants={itemVariants}
            >
              <h3 className="text-xl font-semibold text-[#7ADAA5] mb-2">
                {project.title}
              </h3>
              <p className="text-gray-300 text-sm mb-3 text-justify">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-3">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs bg-[#7ADAA5] text-black rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.status && (
                <p className="text-sm font-medium text-yellow-400 mb-3">
                  {project.status}
                </p>
              )}

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#7ADAA5] hover:underline"
                >
                  <FaGithub /> View Project
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
