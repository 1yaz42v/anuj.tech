"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center bg-black overflow-hidden py-16 md:py-20">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4 md:px-6">
        {/* Left: Text */}
        <div className="text-center md:text-left max-w-lg">
          <motion.h1
            className="text-5xl md:text-6xl font-mono font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            From Security to Software
            <span className="block text-[#7ADAA5] mt-2">
              I Build &amp; Learn<span className="animate-pulse">|</span>
            </span>
          </motion.h1>

          <motion.p
            className="mt-4 md:mt-6 text-lg md:text-xl text-white/60 font-mono"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Ethical hacker, AI tinkerer, and code explorer. I push tech limits with curiosity and creativity.
          </motion.p>
        </div>

        {/* Right: Avatar */}
        <motion.div
          className="flex justify-center w-full md:w-auto relative mt-4 md:mt-0"
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          whileHover={{ scale: 1.05, rotate: 2 }}
        >
          <div className="relative w-72 sm:w-[400px] md:w-[450px] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#7ADAA5]/50">
            {/* Circular rotating hacker text */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
              <div className="absolute w-[380px] h-[380px] flex items-center justify-center">
                <p className="text-[#0ff] font-mono text-lg md:text-xl opacity-70">
                  {"<HACKING> <CODE> <DEBUG> <CYBER> <ML> <INIT>"}
                </p>
              </div>
            </motion.div>

            <motion.div
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/hacker-doodle.png"
                alt="Hacker Doodle"
                width={450}
                height={450}
                className="w-full h-auto"
                priority
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
