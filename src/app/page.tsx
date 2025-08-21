"use client";

import { useState } from "react";
import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/AboutMe";
import Skills from "@/sections/Skills";
import ProjectsSection from "@/sections/Projects";
import { Contact } from "@/sections/Contact";
import { LoadingScreen } from "@/sections/LoadingScreen";
import { DecryptBanner } from "@/sections/DecryptBanner";
import { HackerLogSection } from "@/sections/HackerLogSection";

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <>
      {/* Show loading screen until it completes */}
      <LoadingScreen onComplete={() => setLoadingComplete(true)} />

      {/* Main content shows after loading */}
      {loadingComplete && (
        <>
          <Navbar />
          <Hero />
          <HackerLogSection
            logs={[
              "BOOT SEQUENCE INITIATED...",
              "BIOS CHECK: OK",
              "NETWORK NODES: ONLINE",
              "FIREWALL STATUS: ACTIVE",
              "ENCRYPTION KEYS VERIFIED",
              "AI MODULES LOADED",
              "DATABASE CONNECTION: ESTABLISHED",
              "PORTFOLIO MODULES: INITIALIZING",
              "ACCESS LOGS: SYNCING",
              "INTRUSION DETECTION: NO THREATS",
              "SYSTEM STABILITY: 100%",
              "HACKER MODE: ENABLED",
              "WELCOME, ANUJ SHRESTHA",
            ]}
          />

          <About />
          <Skills />
          <ProjectsSection />
          <DecryptBanner text="--- SYSTEM ONLINE | INITIATING SEQUENCE | AUTHENTICATING USER | LOADING PORTFOLIO MODULES | ENCRYPTION CHECK: OK | " />
          <Contact />
        </>
      )}
    </>
  );
}
