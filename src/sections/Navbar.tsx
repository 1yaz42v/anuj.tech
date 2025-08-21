"use client";

import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaLaptopCode } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// ✅ Updated with your real links
const socialLinks = [
  { href: "https://github.com/1yaz42v", icon: <FaGithub />, label: "GitHub" },
  { href: "https://www.linkedin.com/in/anuj-shrestha-984b0a299/", icon: <FaLinkedin />, label: "LinkedIn" },
  { href: "mailto:anujshrestha2142@gmail.com", icon: <FaEnvelope />, label: "Email" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const hamburgerVariants = {
    closed: { rotate: 0 },
    open: { rotate: 0 },
  };

  const topBar = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 8 },
  };

  const middleBar = {
    closed: { opacity: 1, x: 0 },
    open: { opacity: 0, x: -20 },
  };

  const bottomBar = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -8 },
  };

  return (
    <nav className="bg-black sticky top-0 z-50 pt-4 shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 border-2 border-white/20 rounded-full px-4 py-2">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0 flex items-center cursor-pointer"
            initial={{ scale: 1 }}
            whileHover={{
              scale: 1.3,
              rotate: [0, 10, -10, 0],
              textShadow: "0 0 15px #7ADAA5, 0 0 30px #7ADAA5",
              color: "#7ADAA5",
            }}
            animate={{
              scale: [1, 1.05, 1],
              transition: { repeat: Infinity, duration: 2, ease: "easeInOut" },
            }}
          >
            <FaLaptopCode className="text-[#7ADAA5] text-3xl sm:text-4xl ml-6" />
          </motion.div>

          {/* Desktop navigation links */}
          <div className="hidden md:flex md:items-center md:space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                whileHover={{ scale: 1.1, color: "#7ADAA5" }}
                className="text-white text-sm sm:text-base transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Desktop social links */}
          <div className="hidden md:flex md:items-center md:space-x-6 mr-6">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.3,
                  rotate: 10,
                  color: "#7ADAA5",
                  textShadow: "0 0 10px #7ADAA5",
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-white text-2xl sm:text-3xl"
              >
                {link.icon}
              </motion.a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center mr-4">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-white p-2 focus:outline-none"
            >
              <motion.div
                initial="closed"
                animate={mobileOpen ? "open" : "closed"}
                variants={hamburgerVariants}
                className="relative w-7 h-7 flex flex-col justify-between"
              >
                <motion.span
                  className="block w-7 h-0.5 bg-white rounded"
                  variants={topBar}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <motion.span
                  className="block w-7 h-0.5 bg-white rounded"
                  variants={middleBar}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <motion.span
                  className="block w-7 h-0.5 bg-white rounded"
                  variants={bottomBar}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-2 bg-black border-2 border-white/20 rounded-lg p-4 flex flex-col items-center space-y-4"
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  whileHover={{ scale: 1.1, color: "#7ADAA5" }}
                  className="text-white text-lg transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}

              <div className="flex space-x-6 text-white text-2xl mt-2">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      scale: 1.3,
                      rotate: 10,
                      color: "#7ADAA5",
                      textShadow: "0 0 10px #7ADAA5",
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
