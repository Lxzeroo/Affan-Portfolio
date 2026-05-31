"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GitFork, ExternalLink, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

function FeaturedProject({ p }: { p: typeof profile.projects[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="group relative glass rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 glow-card"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(ellipse at 30% 50%, ${p.color}15, transparent 60%)`,
        }}
      />

      <div className="relative z-10 grid md:grid-cols-2 gap-0">
        {/* Visual side */}
        <div
          className="h-64 md:h-auto min-h-[280px] flex items-center justify-center relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${p.color}20, rgba(0,0,0,0.5))` }}
        >
          {/* Animated pattern */}
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div
            className="relative z-10 w-24 h-24 rounded-3xl flex items-center justify-center text-4xl font-black text-white shadow-2xl group-hover:scale-110 transition-transform duration-500"
            style={{
              background: `linear-gradient(135deg, ${p.color}, ${p.color}99)`,
              fontFamily: "Syne, sans-serif",
              boxShadow: `0 0 60px ${p.color}40`,
            }}
          >
            {p.title[0]}
          </div>
          <span
            className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-white"
            style={{ background: `${p.color}30`, border: `1px solid ${p.color}50` }}
          >
            ⭐ Featured
          </span>
        </div>

        {/* Content side */}
        <div className="p-8 md:p-10 flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest mb-3 block" style={{ color: p.color }}>
              {p.category}
            </span>
            <h3
              className="text-2xl font-black text-white mb-3"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              {p.title}
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-6">{p.description}</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium text-white/60"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white/70 glass border border-white/10 hover:text-white hover:border-white/20 transition-all"
            >
              <GitFork size={15} />
              GitHub
            </a>
            {p.demo && p.demo !== "#" && (
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
                style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)` }}
              >
                <ExternalLink size={15} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ p, delay }: { p: typeof profile.projects[0]; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className="group relative glass rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 glow-card flex flex-col"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(ellipse at 50% 0%, ${p.color}15, transparent 60%)` }}
      />

      {/* Top visual */}
      <div
        className="h-40 relative flex items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${p.color}20, rgba(0,0,0,0.4))` }}
      >
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div
          className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white group-hover:scale-110 transition-transform duration-500"
          style={{
            background: `linear-gradient(135deg, ${p.color}, ${p.color}99)`,
            fontFamily: "Syne, sans-serif",
            boxShadow: `0 0 30px ${p.color}40`,
          }}
        >
          {p.title[0]}
        </div>
        <span
          className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium"
          style={{ background: `${p.color}20`, color: p.color, border: `1px solid ${p.color}40` }}
        >
          {p.category}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
          {p.title}
        </h3>
        <p className="text-white/55 text-sm leading-relaxed mb-4 flex-1">{p.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {p.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-md text-xs text-white/50"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {t}
            </span>
          ))}
          {p.tech.length > 4 && (
            <span className="px-2 py-0.5 rounded-md text-xs text-white/30">+{p.tech.length - 4}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors"
          >
            <GitFork size={13} />
            Code
          </a>
          {p.demo && p.demo !== "#" && (
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto flex items-center gap-1 text-xs font-medium transition-colors"
              style={{ color: p.color }}
            >
              Live <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [featured, ...rest] = profile.projects;

  return (
    <section id="projects" className="py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="orb w-[500px] h-[500px] top-0 right-0"
          style={{ background: "radial-gradient(circle, rgba(79,70,229,0.1), transparent 70%)" }}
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
          <span className="text-sm font-medium text-indigo-400 tracking-widest uppercase">
            My Work
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-white/50 max-w-xl">
            Production-grade applications built with real-world technologies. Each project solves a genuine problem.
          </p>
        </motion.div>

        {/* Featured */}
        <div className="mb-8">
          <FeaturedProject p={featured} />
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p, i) => (
            <ProjectCard key={p.id} p={p} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
