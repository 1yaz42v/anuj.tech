"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface HackerLogProps {
  logs?: string[]; // optional lines to display
  speed?: number; // typing speed in ms
}

export const HackerLogSection: React.FC<HackerLogProps> = ({
  logs = [
    "BOOTING SECURE ENVIRONMENT...",
    "SCANNING NETWORK...",
    "ENCRYPTION KEYS LOADED...",
    "INITIALIZING MACHINE LEARNING MODULES...",
    "DEPLOYING WEB INTERFACES...",
    "MONITORING SYSTEM PERFORMANCE...",
    "SECURITY PROTOCOLS ACTIVE...",
    "PORTFOLIO READY TO VIEW...",
  ],
  speed = 35,
}) => {
  const [displayLines, setDisplayLines] = useState<string[]>([]);
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/{}[]|!@#$%^&*";

  useEffect(() => {
    let currentLine = 0;
    let currentChar = 0;
    const tempLines: string[] = [];

    const interval = setInterval(() => {
      if (currentLine >= logs.length) {
        clearInterval(interval);
        return;
      }

      const line = logs[currentLine];
      let displayLine = "";

      for (let i = 0; i < line.length; i++) {
        if (i <= currentChar) {
          displayLine += line[i];
        } else if (Math.random() < 0.15) {
          displayLine += chars[Math.floor(Math.random() * chars.length)];
        } else {
          displayLine += " ";
        }
      }

      tempLines[currentLine] = displayLine;
      setDisplayLines([...tempLines]);

      currentChar++;
      if (currentChar > line.length) {
        currentChar = 0;
        currentLine++;
      }
    }, speed);

    return () => clearInterval(interval);
  }, [logs, speed]);

  return (
    <section className="w-full py-16 bg-black flex flex-col justify-center items-center border-t border-b border-gray-800">
      {displayLines.map((line, idx) => (
        <motion.p
          key={idx}
          className="font-mono text-center select-none text-2xl md:text-3xl mb-2"
          style={{
            background: "linear-gradient(90deg, #7ADAA5, #0ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "0.05em",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
        >
          {line}
          <span className="animate-pulse ml-1 text-[#7ADAA5]">|</span>
        </motion.p>
      ))}
    </section>
  );
};
