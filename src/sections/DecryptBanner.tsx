"use client";

import { useEffect, useState } from "react";

interface DecryptBannerProps {
  text: string;
}

export const DecryptBanner: React.FC<DecryptBannerProps> = ({ text }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/{}|";

  useEffect(() => {
    const interval = setInterval(() => {
      let newText = "";
      for (let i = 0; i < text.length; i++) {
        const rand = Math.random();
        newText += rand < 0.9 ? text[i] : chars[Math.floor(Math.random() * chars.length)];
      }
      setDisplayText(newText);
    }, 100); // slower, simpler, readable

    return () => clearInterval(interval);
  }, [text]);

  return (
    <section className="w-full py-4 bg-black flex justify-center items-center border-t border-b border-gray-800">
      <h2
        className="text-4xl md:text-5xl font-mono text-center select-none tracking-widest"
        style={{
          background: "linear-gradient(90deg, #7ADAA5, #0ff, #7ADAA5)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {displayText}
      </h2>
    </section>
  );
};
