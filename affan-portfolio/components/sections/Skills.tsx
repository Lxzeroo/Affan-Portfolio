"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/data/profile";

const catColors: Record<string, string> = {
  "Programming Languages": "#4F46E5",
  "Web Development": "#7C3AED",
  "Cloud & DevOps": "#06B6D4",
  Cybersecurity: "#EF4444",
  "Business & Analytics": "#F59E0B",
  "Tools & Platforms": "#22C55E",
  "AI & ML": "#EC4899",
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative" style={{ background: "rgba(11,11,11,0.5)" }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="orb w-96 h-96 bottom-0 left-1/4"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.08), transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-3 mb-16"
        >
          <span className="text-sm font-medium text-cyan-400 tracking-widest uppercase">
            Technical Toolkit
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-white/50 max-w-xl">
            A curated set of technologies I work with across software development, cloud, AI, and business systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {Object.entries(profile.skills).map(([category, skills], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.08 }}
              className="glass rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 group glow-card"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-2 h-8 rounded-full shrink-0"
                  style={{ background: catColors[category] || "#4F46E5" }}
                />
                <h3
                  className="text-sm font-bold text-white/90"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {category}
                </h3>
              </div>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-2">
                {(skills as string[]).map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: ci * 0.08 + si * 0.04 }}
                    className="skill-pill px-3 py-1.5 rounded-lg text-xs font-medium text-white/70 cursor-default select-none"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
