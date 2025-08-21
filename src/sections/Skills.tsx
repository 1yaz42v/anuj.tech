"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  FaReact,
  FaGitAlt,
  FaPython,
  FaJava,
  FaLinux,
  FaShieldAlt,
  FaLock,
  FaBug,
  FaNetworkWired,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiTensorflow,
  SiPytorch,
} from "react-icons/si";

interface Skill {
  name: string;
  icon: React.ReactElement;
}

const skills: Skill[] = [
  // --- Development Skills ---
  { name: "ReactJs", icon: <FaReact className="text-cyan-400" /> },
  { name: "NextJs", icon: <SiNextdotjs className="text-white" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
  { name: "Tailwind", icon: <SiTailwindcss className="text-sky-400" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
  { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
  { name: "Python", icon: <FaPython className="text-yellow-400" /> },
  { name: "Java", icon: <FaJava className="text-red-500" /> },
  { name: "Linux", icon: <FaLinux className="text-gray-300" /> },
  { name: "SQL", icon: <SiMysql className="text-blue-600" /> },
  { name: "TensorFlow", icon: <SiTensorflow className="text-orange-500" /> },
  { name: "PyTorch", icon: <SiPytorch className="text-red-500" /> },

  // --- Cybersecurity Skills ---
  { name: "Wireshark", icon: <FaNetworkWired className="text-blue-400" /> },
  { name: "Metasploit", icon: <FaShieldAlt className="text-green-400" /> },
  { name: "Burp Suite", icon: <FaBug className="text-orange-400" /> },
  { name: "Nmap", icon: <FaNetworkWired className="text-teal-400" /> },
  { name: "Firewall", icon: <FaLock className="text-red-400" /> },
];

// --- Animation Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 12 },
  },
};

const InfoSection: React.FC = () => {
  return (
    <section className="py-10">
      <div className="container mx-auto">
        {/* Title */}
        <motion.h2
          className="text-3xl font-bold text-[#7ADAA5] mb-6 text-center"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Skills
        </motion.h2>

        {/* Skills Grid */}
        <motion.div
          className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 justify-items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              className="flex items-center justify-center w-32 h-10 border-2 border-[#7ADAA5] rounded-md bg-[#7ADAA5] p-[2px] hover:bg-[#6FCF9C] transition-transform hover:scale-105"
              variants={itemVariants}
            >
              <div className="flex items-center justify-center w-full h-full bg-black rounded-md text-white space-x-2 px-2">
                <span className="text-lg flex items-center">{skill.icon}</span>
                <span className="text-sm font-medium">{skill.name}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default InfoSection;
