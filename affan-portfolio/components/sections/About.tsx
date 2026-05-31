"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Target, Code2, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

const highlights = [
  { icon: GraduationCap, label: "Education", value: profile.education.degree, sub: profile.education.institution },
  { icon: Target, label: "Focus Areas", value: "Cybersecurity & Cloud", sub: "Architecture & Dev Roles" },
  { icon: Code2, label: "Projects Built", value: "10+ Projects", sub: "Deployed & Production-grade" },
  { icon: Sparkles, label: "Currently", value: "3rd Year CSBS", sub: "Placement Preparation" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="orb w-96 h-96 top-1/2 right-0"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.1), transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-3 mb-16"
        >
          <span className="text-sm font-medium text-indigo-400 tracking-widest uppercase">
            Who I Am
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div className="glass rounded-2xl p-8 border border-white/10 glow-card">
              {profile.about.split("\n\n").map((para, i) => (
                <p key={i} className="text-white/70 leading-relaxed text-base mb-4 last:mb-0">
                  {para.trim()}
                </p>
              ))}
            </div>

            {/* Education card */}
            <div className="glass rounded-2xl p-6 border border-white/10 flex items-center gap-5">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}
              >
                <GraduationCap size={22} className="text-white" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{profile.education.degree}</p>
                <p className="text-white/50 text-sm">{profile.education.institution}</p>
                <p className="text-indigo-400 text-xs mt-1">{profile.education.year}</p>
              </div>
            </div>
          </motion.div>

          {/* Right — Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map(({ icon: Icon, label, value, sub }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="glass rounded-2xl p-6 border border-white/10 hover:border-indigo-500/30 transition-all duration-300 group glow-card"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.3), rgba(124,58,237,0.2))" }}
                >
                  <Icon size={18} className="text-indigo-300" />
                </div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-2">{label}</p>
                <p className="text-white font-semibold text-sm leading-snug" style={{ fontFamily: "Syne, sans-serif" }}>{value}</p>
                <p className="text-white/40 text-xs mt-1">{sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
