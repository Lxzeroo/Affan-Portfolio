"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Trophy } from "lucide-react";
import { profile } from "@/data/profile";

const iconMap: Record<string, typeof Briefcase> = {
  Freelance: Briefcase,
  Competition: Trophy,
};

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 relative" style={{ background: "rgba(11,11,11,0.5)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-3 mb-16"
        >
          <span className="text-sm font-medium text-purple-400 tracking-widest uppercase">
            Background
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Experience &amp; <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        <div className="relative max-w-3xl">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/50 to-transparent" />

          <div className="flex flex-col gap-10">
            {profile.experience.map((exp, i) => {
              const Icon = iconMap[exp.type] || Briefcase;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative pl-16"
                >
                  {/* Dot */}
                  <div
                    className="absolute left-0 top-2 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}
                  >
                    <Icon size={18} className="text-white" />
                  </div>

                  <div className="glass rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all glow-card">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3
                          className="text-lg font-bold text-white"
                          style={{ fontFamily: "Syne, sans-serif" }}
                        >
                          {exp.role}
                        </h3>
                        <p className="text-indigo-400 text-sm font-medium">{exp.org}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs text-white/50 glass border border-white/10">
                        {exp.duration}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {exp.achievements.map((a, ai) => (
                        <li key={ai} className="flex items-start gap-2 text-sm text-white/60">
                          <span className="text-indigo-400 mt-0.5 shrink-0">—</span>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
