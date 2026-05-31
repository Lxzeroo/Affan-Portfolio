"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/data/profile";

export default function Roadmap() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-3 mb-16"
        >
          <span className="text-sm font-medium text-purple-400 tracking-widest uppercase">
            The Journey
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            My <span className="gradient-text">Roadmap</span>
          </h2>
        </motion.div>

        {/* Horizontal timeline for desktop, vertical for mobile */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {profile.roadmap.map((item, i) => {
              const isNow = item.year === "2026";
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center text-center gap-3 relative"
                >
                  {/* Dot */}
                  <div
                    className={`w-6 h-6 rounded-full border-2 z-10 ${
                      isNow
                        ? "bg-indigo-500 border-indigo-400"
                        : "bg-white/10 border-white/20"
                    } ${isNow ? "pulse-glow" : ""}`}
                    style={isNow ? { boxShadow: "0 0 20px rgba(79,70,229,0.6)" } : {}}
                  />

                  {/* Year */}
                  <span
                    className={`text-lg font-black ${isNow ? "text-indigo-400" : "text-white/40"}`}
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {item.year}
                  </span>

                  {/* Title */}
                  <p className={`text-sm font-semibold ${isNow ? "text-white" : "text-white/70"}`}
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {item.title}
                  </p>

                  {/* Desc */}
                  <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>

                  {isNow && (
                    <span className="text-xs px-2 py-0.5 rounded-full text-emerald-400 border border-emerald-500/30"
                      style={{ background: "rgba(34,197,94,0.1)" }}
                    >
                      Now
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
