import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaCheckCircle, FaMapMarkerAlt } from "react-icons/fa";

const experiences = [
  {
    role: "Cybersecurity Analyst (VAPT)",
    company: "NEXXOFT INFOTEL LIMITED",
    duration: "Mar 2024 – Present",
    location: "Hyderabad",
    points: [
      "Conducted end-to-end VAPT on web applications and REST APIs",
      "Identified critical vulnerabilities including SQL Injection, XSS, IDOR, and authentication bypass",
      "Performed manual penetration testing beyond automated tools",
      "Executed full security lifecycle: reconnaissance → scanning → exploitation → reporting",
      "Assessed API vulnerabilities like broken access control and insecure endpoints",
      "Delivered detailed reports with CVSS scoring and remediation steps",
      "Collaborated with developers to validate fixes and improve application security",
      "Promoted secure coding practices by highlighting recurring vulnerabilities"
    ]
  }
];

const ExperienceSection = () => {
  const containerRef = useRef(null);

  return (
    <section id="experience" ref={containerRef} className="relative w-full py-24 md:py-32 bg-[#030303] overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[#c2a4ff] font-mono text-xs tracking-[0.4em] uppercase mb-4"
          >
            Professional Path
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-display font-black text-white uppercase tracking-tighter"
          >
            EXP<span className="text-white/20">ERIENCE.</span>
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative pl-8 md:pl-12 border-l border-white/10"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#c2a4ff] shadow-[0_0_15px_#c2a4ff]" />
              
              <div className="bg-[#050505] border border-white/10 rounded-3xl p-8 md:p-12 hover:border-[#c2a4ff]/30 transition-colors group">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
                  <div>
                    <h3 className="text-2xl md:text-4xl font-display font-bold text-white mb-2">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-white/50 font-mono text-sm">
                      <span className="flex items-center gap-2"><FaBriefcase className="text-[#c2a4ff]" /> {exp.company}</span>
                      <span className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#c2a4ff]" /> {exp.location}</span>
                    </div>
                  </div>
                  <div className="px-6 py-2 rounded-full border border-[#c2a4ff]/20 bg-[#c2a4ff]/5 text-[#c2a4ff] font-mono text-xs flex items-center gap-2 whitespace-nowrap">
                    <FaCalendarAlt /> {exp.duration}
                  </div>
                </div>

                <ul className="space-y-4">
                  {exp.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-4 text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                      <FaCheckCircle className="mt-1.5 shrink-0 text-[#c2a4ff] text-xs" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
