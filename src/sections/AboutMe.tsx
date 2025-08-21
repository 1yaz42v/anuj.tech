"use client";

import React, { useEffect, useState } from "react";

const useDecryptText = (fullText: string, speed = 30) => {
  const [text, setText] = useState(fullText);

  useEffect(() => {
    let index = 0;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/{}|";
    const interval = setInterval(() => {
      let newText = "";
      for (let i = 0; i < fullText.length; i++) {
        newText += i <= index ? fullText[i] : chars[Math.floor(Math.random() * chars.length)];
      }
      setText(newText);
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [fullText, speed]);

  return text;
};

const About: React.FC = () => {
  const decryptedText = useDecryptText(
    "I’m Anuj, a cybersecurity student with a perfectionist streak. My playground? Networks, exploits, and machine learning models. I tinker, experiment, and prototype, always hunting for elegant solutions and pushing tech limits.",
    30
  );

  return (
    <section id="about" className="py-12 bg-black text-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        <h2 className="text-4xl font-extrabold mb-6 text-[#7ADAA5] font-mono text-center md:text-left">
          About Me
        </h2>
        <p className="text-lg sm:text-xl text-[#7ADAA5]/80 leading-relaxed font-mono text-justify">
          {decryptedText}
          <span className="animate-pulse ml-1">|</span>
        </p>
      </div>
    </section>
  );
};

export default About;
