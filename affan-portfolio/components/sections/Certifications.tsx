"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BadgeCheck } from "lucide-react";
import { profile } from "@/data/profile";

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="orb w-96 h-96 top-0 left-1/2"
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
          <span className="text-sm font-medium text-cyan-400 tracking-widest uppercase">
            Credentials
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Certifications &amp; <span className="gradient-text">Badges</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {profile.certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 group glow-card flex flex-col gap-4"
              style={{
                "--cert-color": cert.color,
              } as React.CSSProperties}
            >
              {/* Logo area */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300"
                style={{
                  background: `${cert.color}20`,
                  border: `1px solid ${cert.color}30`,
                }}
              >
                {cert.logo}
              </div>

              <div className="flex-1">
                <h3
                  className="text-sm font-bold text-white leading-snug mb-1"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {cert.title}
                </h3>
                <p className="text-xs text-white/50">{cert.issuer}</p>
              </div>

              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-lg"
                  style={{ background: `${cert.color}15`, color: cert.color }}
                >
                  {cert.date}
                </span>
                <BadgeCheck size={16} className="text-emerald-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
