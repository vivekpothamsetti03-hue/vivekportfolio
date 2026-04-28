import React from "react";
import { motion } from "framer-motion";
import { FaUserShield, FaBug, FaGraduationCap, FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import { SiKalilinux, SiWireshark } from "react-icons/si";

const AboutSection = () => {
  return (
    <section id="about" className="relative w-full py-24 md:py-32 bg-[#030303] overflow-hidden">
      {/* --- Background Effects --- */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">

        {/* --- Header --- */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block relative"
          >
            <h2
              className="font-display font-black text-white uppercase leading-[0.8] tracking-tighter"
              style={{ fontSize: "clamp(3rem, 12vw, 9rem)" }}
            >
              THE <span className="text-[#c2a4ff]">MIND.</span>
            </h2>
          </motion.div>
        </div>

        {/* --- Bento Grid Layout --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {/* Card 1: The Bio (Span 2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 bg-[#050505] border border-white/10 p-8 rounded-3xl relative overflow-hidden group hover:border-[#c2a4ff]/30 transition-colors"
          >
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
              <FaUserShield className="text-8xl text-[#c2a4ff]" />
            </div>

            <div className="relative z-10">
              <span className="text-[#c2a4ff] font-mono text-xs tracking-widest uppercase mb-4 block">// 01. Who I Am</span>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                Vivek Pothamsetti.
                <span className="text-white/40 block text-2xl mt-2 font-normal">Cybersecurity Analyst & VAPT Specialist.</span>
              </h3>
              <p className="text-white/60 leading-relaxed max-w-lg">
                I specialize in Vulnerability Assessment and Penetration Testing (VAPT), with a focus on web and API security. Over the last 2 years, I've dedicated myself to identifying critical flaws and strengthening the security posture of digital applications.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Current Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#080808] border border-white/10 p-8 rounded-3xl relative overflow-hidden group hover:border-[#c2a4ff]/30 transition-colors flex flex-col justify-between"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#c2a4ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div>
              <span className="text-[#c2a4ff] font-mono text-xs tracking-widest uppercase mt-2 block">// 02. Current Focus</span>
            </div>

            <div className="mt-2">
              <div className="text-white/40 text-sm mb-1 uppercase tracking-wider font-mono">Exploring</div>
              <div className="text-xl font-bold text-white">Advanced Exploitation & Cloud Security</div>
              <div className="text-sm text-[#c2a4ff]/80 mt-1">Researching Evolving Threat Vectors</div>
            </div>
          </motion.div>

          {/* Card 3: Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#080808] border border-white/10 p-8 rounded-3xl relative overflow-hidden group hover:border-[#c2a4ff]/30 transition-colors"
          >
            <FaGraduationCap className="text-4xl text-white/10 absolute top-6 right-6 group-hover:text-[#c2a4ff]/20 transition-colors" />
            <span className="text-[#c2a4ff] font-mono text-xs tracking-widest uppercase mb-8 block">// 03. Education</span>

            <div className="space-y-4">
              <div>
                <h4 className="text-xl font-bold text-white">B.Tech (CSIT)</h4>
                <p className="text-white/50 text-sm">CVR College of Engineering</p>
                <div className="flex justify-between items-center text-xs mt-1">
                  <span className="text-[#c2a4ff] font-mono">CGPA: 6.46</span>
                  <span className="text-white font-mono">2021 – 2024</span>
                </div>
              </div>
              <div className="h-[1px] w-full bg-white/5" />
              <div>
                <h4 className="text-lg font-bold text-white">Intermediate</h4>
                <p className="text-white/50 text-sm">Pranava Junior College</p>
                <div className="flex justify-between items-center text-xs mt-1">
                  <span className="text-[#c2a4ff] font-mono">Marks: 850/1000</span>
                  <span className="text-white font-mono">2018 – 2020</span>
                </div>
              </div>
              <div className="h-[1px] w-full bg-white/5" />
              <div>
                <h4 className="text-lg font-bold text-white">SSC</h4>
                <p className="text-white/50 text-sm">Viswabharati School</p>
                <div className="flex justify-between items-center text-xs mt-1">
                  <span className="text-[#c2a4ff] font-mono">GPA: 9.5/10</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: The Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-2 bg-[#050505] border border-white/10 p-8 rounded-3xl relative overflow-hidden group hover:border-[#c2a4ff]/30 transition-colors"
          >
            <div className="absolute -right-10 -bottom-10 opacity-5">
              <FaShieldAlt className="text-[12rem] text-white" />
            </div>

            <span className="text-[#c2a4ff] font-mono text-xs tracking-widest uppercase mb-6 block">// 04. The Vision</span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <p className="text-xl md:text-2xl font-light text-white leading-relaxed">
                "I secure digital ecosystems by thinking like an <span className="text-[#c2a4ff] italic font-bold">adversary</span> to protect as a guardian."
              </p>

              <div className="flex flex-col justify-end space-y-4">
                <div className="flex items-center gap-4 text-sm text-white/60 border-l border-white/10 pl-4">
                  <FaBug className="text-red-400" />
                  <span>Vulnerability Specialist</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-white/60 border-l border-white/10 pl-4">
                  <SiKalilinux className="text-blue-400" />
                  <span>Offensive Security Expert</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 5: Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-[#080808] border border-white/10 p-8 rounded-3xl relative overflow-hidden group hover:border-[#c2a4ff]/30 transition-colors"
          >
            <span className="text-[#c2a4ff] font-mono text-xs tracking-widest uppercase mb-6 block">// 05. Credentials</span>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="w-12 h-12 rounded-full bg-[#c2a4ff]/10 flex items-center justify-center text-[#c2a4ff] text-xl">
                <FaCheckCircle />
              </div>
              <div>
                <h4 className="text-white font-bold">CCNA</h4>
                <p className="text-white/40 text-xs">Cisco Certified Network Associate</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;