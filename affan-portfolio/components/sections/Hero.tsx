"use client";
import { motion, type Variants } from "framer-motion";
import { GitFork, Globe, Mail, Download, ArrowRight, MapPin, Briefcase, Zap } from "lucide-react";
import { profile } from "@/data/profile";

const socials = [
  { icon: GitFork, href: profile.github, label: "GitHub" },
  { icon: Globe, href: profile.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

const techBadges = ["Next.js", "Python", "AWS", "Cybersecurity", "ML"];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
};

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center grid-bg overflow-hidden"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="orb w-[600px] h-[600px] -top-40 -left-40"
          style={{ background: "radial-gradient(circle, rgba(79,70,229,0.18), transparent 70%)" }}
        />
        <div
          className="orb w-[500px] h-[500px] top-1/2 -right-32"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)" }}
        />
        <div
          className="orb w-[400px] h-[400px] bottom-0 left-1/3"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.08), transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            {/* Status badge */}
            <motion.div variants={item} className="inline-flex">
              <span className="glass px-4 py-2 rounded-full text-sm font-medium text-emerald-400 border border-emerald-500/20 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {profile.availability}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={item}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              <span className="text-white">Building</span>{" "}
              <span className="gradient-text">Digital</span>
              <br />
              <span className="text-white">Experiences</span>
              <br />
              <span className="text-white/40">That Create</span>{" "}
              <span className="accent-gradient">Impact.</span>
            </motion.h1>

            {/* Sub */}
            <motion.div variants={item} className="flex flex-col gap-1">
              <p
                className="text-lg font-semibold text-white/80"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {profile.title}
              </p>
              <p className="text-base text-white/50">{profile.subtitle}</p>
            </motion.div>

            {/* Description */}
            <motion.p variants={item} className="text-white/60 text-base leading-relaxed max-w-lg">
              {profile.description}
            </motion.p>

            {/* Buttons */}
            <motion.div variants={item} className="flex flex-wrap gap-4">
              <motion.button
                onClick={() => scrollTo("projects")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all"
                style={{
                  background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
                  boxShadow: "0 0 30px rgba(79,70,229,0.35)",
                }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(79,70,229,0.55)" }}
                whileTap={{ scale: 0.97 }}
              >
                View Projects
                <ArrowRight size={16} />
              </motion.button>
              <motion.a
                href={profile.resumeLink}
                target="_blank"
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white/80 glass border border-white/10 hover:text-white hover:border-white/20 transition-all"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={16} />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Socials */}
            <motion.div variants={item} className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/50 hover:text-white border border-white/10 hover:border-white/20 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
              <span className="text-white/20 ml-1">|</span>
              <span className="text-white/40 text-sm">{profile.location}</span>
            </motion.div>
          </motion.div>

          {/* RIGHT — Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="floating relative">
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-3xl pulse-glow"
                style={{
                  background: "linear-gradient(135deg, rgba(79,70,229,0.2), rgba(6,182,212,0.1))",
                  transform: "scale(1.02)",
                  zIndex: 0,
                  borderRadius: "24px",
                }}
              />

              <div
                className="relative z-10 glass rounded-3xl p-8 w-80 border border-white/10 glow-card"
              >
                {/* Avatar placeholder */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div
                      className="w-28 h-28 rounded-full flex items-center justify-center text-4xl font-black text-white"
                      style={{
                        background: "linear-gradient(135deg, #4F46E5, #7C3AED, #06B6D4)",
                        fontFamily: "Syne, sans-serif",
                        boxShadow: "0 0 40px rgba(79,70,229,0.5)",
                      }}
                    >
                      A
                    </div>
                    <span className="absolute bottom-0 right-0 w-5 h-5 bg-emerald-400 rounded-full border-2 border-[#050505]" />
                  </div>
                </div>

                {/* Name & role */}
                <div className="text-center mb-6">
                  <h3
                    className="text-xl font-bold text-white mb-1"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {profile.fullName}
                  </h3>
                  <p className="text-white/50 text-sm">{profile.title}</p>
                </div>

                {/* Info rows */}
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex items-center gap-3 text-sm text-white/60">
                    <MapPin size={14} className="text-indigo-400 shrink-0" />
                    {profile.location}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white/60">
                    <Briefcase size={14} className="text-purple-400 shrink-0" />
                    {profile.education.degree}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-emerald-400">
                    <Zap size={14} className="shrink-0" />
                    {profile.availability}
                  </div>
                </div>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2">
                  {techBadges.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium text-white/70 border border-white/10"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
