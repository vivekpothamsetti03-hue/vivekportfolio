import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FaShieldAlt, FaBug, FaTerminal, FaUserSecret, FaLock, FaNetworkWired, FaTools, FaCode, FaWindows, FaSearch
} from "react-icons/fa";
import {
  SiKalilinux, SiWireshark, SiPostman, SiBurpsuite, SiMetasploit, SiPython
} from "react-icons/si";

// 1. Define the Data with specific colors/icons for the "Process" style cards
const skillCategories = [
  {
    id: "01",
    title: "Offensive Security",
    desc: "The primary toolkit. Specialized in identifying security loopholes across web infrastructures and API endpoints using industry-standard methodologies.",
    icon: <FaUserSecret />,
    color: "from-[#c2a4ff] to-[#7a4bd4]", // Purple Gradient
    skills: [
      { name: "VAPT", icon: <FaShieldAlt className="text-[#c2a4ff]" /> },
      { name: "Web Security", icon: <FaCode className="text-[#61DAFB]" /> },
      { name: "API Security", icon: <SiPostman className="text-[#FF6C37]" /> },
      { name: "OWASP Top 10", icon: <FaLock className="text-red-400" /> },
      { name: "Auth Testing", icon: <FaLock className="text-emerald-400" /> },
      { name: "Penetration Testing", icon: <FaTerminal className="text-white" /> },
      { name: "Reconnaissance", icon: <FaSearch className="text-cyan-400" /> },
      { name: "Risk Analysis", icon: <FaShieldAlt className="text-yellow-400" /> },
    ]
  },
  {
    id: "02",
    title: "Vulnerability Arsenal",
    desc: "The exploitation engine. Expert in identifying and demonstrating critical vulnerabilities that compromise application integrity.",
    icon: <FaBug />,
    color: "from-[#4ade80] to-[#22c55e]", // Green Gradient
    skills: [
      { name: "SQL Injection", icon: <FaBug className="text-red-500" /> },
      { name: "XSS", icon: <FaBug className="text-orange-500" /> },
      { name: "CSRF", icon: <FaBug className="text-yellow-500" /> },
      { name: "IDOR", icon: <FaBug className="text-green-500" /> },
      { name: "SSRF", icon: <FaBug className="text-blue-500" /> },
      { name: "Broken Auth", icon: <FaLock className="text-purple-500" /> },
      { name: "Exploitation", icon: <FaTerminal className="text-white" /> },
      { name: "Remediation", icon: <FaShieldAlt className="text-emerald-400" /> },
    ]
  },
  {
    id: "03",
    title: "Tech & Tools",
    desc: "The tactical layer. Utilizing professional-grade security software and environments to perform deep-dive technical assessments.",
    icon: <FaTools />,
    color: "from-[#60a5fa] to-[#3b82f6]", // Blue Gradient
    skills: [
      { name: "Burp Suite", icon: <SiBurpsuite className="text-[#FF6633]" /> },
      { name: "OWASP ZAP", icon: <FaShieldAlt className="text-[#61DAFB]" /> },
      { name: "Metasploit", icon: <SiMetasploit className="text-white" /> },
      { name: "Kali Linux", icon: <SiKalilinux className="text-[#557CF2]" /> },
      { name: "Wireshark", icon: <SiWireshark className="text-[#1679A7]" /> },
      { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
      { name: "Windows Security", icon: <FaWindows className="text-[#0078D6]" /> },
      { name: "Networking", icon: <FaNetworkWired className="text-green-400" /> },
    ]
  },
];

// 2. The "SkillCard" Component - Adapting the Stacking Logic
const SkillCard = ({ i, title, desc, id, icon, color, skills, progress, range, targetScale }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={container} id="skills" className="h-screen flex items-center justify-center sticky top-0">
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`, // Stacking offset
        }}
        className="flex flex-col relative -top-[25%] h-[600px] md:h-[500px] w-[90vw] md:w-[1000px] rounded-3xl p-8 md:p-12 border border-white/10 bg-[#050505] shadow-2xl origin-top overflow-hidden group"
      >
        {/* Colorful Gradient Backdrop */}
        <div className={`absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br ${color} opacity-10 blur-[100px] rounded-full pointer-events-none group-hover:opacity-20 transition-opacity duration-500`} />

        {/* Header Section of the Card */}
        <div className="flex justify-between items-start z-10 mb-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white text-lg">
                {icon}
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white uppercase tracking-tight">
                {title}
              </h2>
            </div>
            <p className="text-white/40 text-sm md:text-base font-light max-w-lg leading-relaxed pl-14">
              {desc}
            </p>
          </div>
          <span className="text-6xl md:text-8xl font-display font-black text-white/5 select-none">{id}</span>
        </div>

        {/* The Grid of Skills (The "Meat" of this specific section) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 z-10 overflow-y-auto md:overflow-visible pr-2">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-3 md:p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group/skill"
            >
              <span className="text-2xl transition-transform group-hover/skill:scale-110">{skill.icon}</span>
              <span className="text-xs font-mono text-white/60 uppercase tracking-widest">{skill.name}</span>
            </div>
          ))}
        </div>

        {/* Progress Bar (Decorative) */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className={`h-full bg-gradient-to-r ${color} origin-left`}
          />
        </div>

      </motion.div>
    </div>
  );
};

// 3. The Main Section Component
export default function SkillsSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={container} className="bg-[#030303] relative mt-32">

      {/* Section Intro (Sticky Header) */}
      <div className="h-[50vh] flex flex-col items-center justify-center sticky top-0 z-0 px-4">
        <span className="text-[#c2a4ff] font-mono text-xs tracking-[0.4em] uppercase mb-4">Offensive Arsenal</span>
        <h2 className="text-[12vw] md:text-[10vw] font-display font-black text-white leading-[0.8] uppercase tracking-tighter text-center">
          THE <br /> <span className="text-white/20">TECH.</span>
        </h2>
      </div>

      {/* Cards Container */}
      <div className="relative z-10 pb-[20vh]">
        {skillCategories.map((category, i) => {
          // Calculate scale so cards shrink slightly as they stack
          const targetScale = 1 - (skillCategories.length - i) * 0.05;

          return (
            <SkillCard
              key={i}
              i={i}
              {...category}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </div>
  );
}