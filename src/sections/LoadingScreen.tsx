"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [done, setDone] = useState(false);

  const technicalTerms = [
    "ENCRYPT",
    "FIREWALL",
    "PROXY",
    "EXPLOIT",
    "ROOTKIT",
    "PACKET",
    "TOR",
    "VIRUS",
    "MALWARE",
    "SSH",
    "BUFFER_OVERFLOW",
    "BACKDOOR",
    "KEYLOGGER",
    "DDOS",
    "PENTEST",
    "CIPHER",
    "HASH",
  ];
  const circularText = technicalTerms.join(" • ");

  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/{}[]|!@#$%^&*";
  const [centerText, setCenterText] = useState("");

  // Hacker-style center text
  useEffect(() => {
    let index = 0;
    const textInterval = setInterval(() => {
      let newText = "";
      const fullText = "SYSTEM BOOTING...";
      for (let i = 0; i < fullText.length; i++) {
        if (i <= index) {
          newText += fullText[i];
        } else {
          newText += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      setCenterText(newText);
      index++;
      if (index > fullText.length) clearInterval(textInterval);
    }, 70);

    const timer = setTimeout(() => {
      setDone(true);
      setTimeout(() => onComplete(), 500);
    }, 4000);

    return () => {
      clearInterval(textInterval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  // Matrix background setup
  const [matrixCols, setMatrixCols] = useState<string[][]>([]);

  useEffect(() => {
    const columns = Math.floor(window.innerWidth / 20);
    const rows = Math.floor(window.innerHeight / 20);
    const charsArray: string[][] = Array.from({ length: columns }, () =>
      Array.from(
        { length: rows },
        () => chars[Math.floor(Math.random() * chars.length)]
      )
    );
    setMatrixCols(charsArray);

    const interval = setInterval(() => {
      setMatrixCols((prev) =>
        prev.map((col) =>
          col.map(() => chars[Math.floor(Math.random() * chars.length)])
        )
      );
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Matrix background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 flex justify-center opacity-20 pointer-events-none">
              {matrixCols.map((col, i) => (
                <div key={i} className="flex flex-col space-y-1">
                  {col.map((c, j) => (
                    <span
                      key={j}
                      className="text-[#00FF41] font-mono text-[12px] leading-[12px]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Circular loader */}
          <motion.div
            className="w-96 h-96 relative flex items-center justify-center z-10"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          >
            <svg viewBox="0 0 100 100" className="w-96 h-96 absolute">
              <defs>
                <path
                  id="orbitPath"
                  d="M50,50 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text
                fill="#7ADAA5"
                fontSize="7"
                fontWeight="700"
                fontFamily="monospace"
                letterSpacing="0.1em"
              >
                <textPath xlinkHref="#orbitPath" startOffset="0%">
                  {circularText.repeat(3)}
                </textPath>
              </text>
            </svg>
          </motion.div>

          {/* Center hacker text */}
          <motion.h1
            className="text-4xl md:text-5xl mt-6 font-mono font-extrabold text-[#7ADAA5] text-center select-none tracking-wider z-20"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0, 1, 0.85, 1], y: [10, 0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {centerText}
            <span className="animate-pulse ml-1">|</span>
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
