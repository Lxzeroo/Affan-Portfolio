"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GitFork, Globe, Mail, Download, ExternalLink, Share2, Users } from "lucide-react";
import { profile } from "@/data/profile";

const contacts = [
  { icon: Globe, label: "LinkedIn", sub: "Connect professionally", href: profile.linkedin, color: "#0A66C2" },
  { icon: GitFork, label: "GitHub", sub: `@${profile.github.split("/").pop()}`, href: profile.github, color: "#fff" },
  { icon: Mail, label: "Email", sub: profile.email, href: `mailto:${profile.email}`, color: "#EA4335" },
  { icon: Share2, label: "Share2", sub: "Follow me", href: profile.instagram, color: "#E1306C" },
  { icon: Users, label: "Users", sub: "Connect", href: profile.facebook, color: "#1877F2" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32 relative" style={{ background: "rgba(11,11,11,0.5)" }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="orb w-[500px] h-[500px] bottom-0 left-1/2 -translate-x-1/2"
          style={{ background: "radial-gradient(circle, rgba(79,70,229,0.12), transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-indigo-400 tracking-widest uppercase block mb-4">
            Get In Touch
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white mb-6"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Amazing Together.</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto text-base">
            Open to internships, placements, collaborations, and interesting conversations.
            Reach out via any platform below.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto mb-12">
          {contacts.map(({ icon: Icon, label, sub, href, color }, i) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="glass rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 group glow-card flex items-center gap-4"
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300"
                style={{ background: `${color}20`, border: `1px solid ${color}30` }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm" style={{ fontFamily: "Syne, sans-serif" }}>{label}</p>
                <p className="text-white/40 text-xs truncate">{sub}</p>
              </div>
              <ExternalLink size={14} className="text-white/20 group-hover:text-white/50 transition-colors shrink-0" />
            </motion.a>
          ))}
        </div>

        {/* Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center"
        >
          <motion.a
            href={profile.resumeLink}
            target="_blank"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-semibold text-base transition-all"
            style={{
              background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
              boxShadow: "0 0 40px rgba(79,70,229,0.35)",
            }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(79,70,229,0.55)" }}
            whileTap={{ scale: 0.97 }}
          >
            <Download size={18} />
            Download My Resume
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
