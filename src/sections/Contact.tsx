"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID as string,
        e.currentTarget,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string
      )
      .then(() => {
        alert("Message Sent!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => alert("Oops! Something went wrong. Please try again."));
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden py-16"
    >
      <MatrixRainSmooth />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 w-full max-w-lg px-4"
      >
        <motion.h2
          className="text-3xl font-extrabold text-center mb-8 text-[#7ADAA5]"
          initial={{ scale: 0.95 }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          Get In Touch
        </motion.h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {["name", "email"].map((field) => (
            <motion.input
              key={field}
              type={field === "email" ? "email" : "text"}
              name={field}
              value={formData[field as keyof FormData]}
              onChange={handleChange}
              placeholder={field === "name" ? "Your Name" : "example@email.com"}
              required
              whileFocus={{
                scale: 1.02,
                boxShadow: "0 0 12px #7ADAA5, 0 0 24px #00FF41",
              }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-[#7ADAA5] focus:bg-[#7ADAA5]/5 font-mono text-lg"
            />
          ))}

          <motion.textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message..."
            rows={5}
            required
            whileFocus={{
              scale: 1.02,
              boxShadow: "0 0 12px #7ADAA5, 0 0 24px #00FF41",
            }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-[#7ADAA5] focus:bg-[#7ADAA5]/5 font-mono text-lg"
          />

          <motion.button
            type="submit"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 18px #7ADAA5, 0 0 36px #00FF41",
              rotate: [0, 1, -1, 0],
            }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-full bg-[#7ADAA5] text-black py-3 px-6 rounded font-extrabold text-lg tracking-wider"
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
};

// Smooth Matrix rain using CSS animations
const MatrixRainSmooth = () => {
  const columns = 30;
  const rows = 20;
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";

  return (
    <div className="absolute inset-0 flex justify-between pointer-events-none">
      {Array.from({ length: columns }).map((_, colIndex) => {
        const duration = 4 + Math.random() * 2; // 4-6s
        return (
          <div
            key={colIndex}
            className="flex flex-col animate-fall"
            style={{ animationDuration: `${duration}s` }}
          >
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <span
                key={rowIndex}
                className="text-[#00FF41] font-mono text-[14px] leading-[14px]"
                style={{ opacity: Math.random() * 0.8 + 0.2 }}
              >
                {chars[Math.floor(Math.random() * chars.length)]}
              </span>
            ))}
          </div>
        );
      })}

      <style jsx>{`
        @keyframes fall {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-fall {
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};
