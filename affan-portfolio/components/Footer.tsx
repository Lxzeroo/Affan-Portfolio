"use client";
import { GitFork, Globe, Mail, Share2 } from "lucide-react";
import { profile } from "@/data/profile";

const navLinks = ["About", "Skills", "Projects", "Experience", "Certifications", "Contact"];

export default function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span
              className="text-2xl font-black"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              <span className="accent-gradient">{profile.name}</span>
              <span className="text-white/20">.</span>
            </span>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              CS & Business Systems Student. Building digital experiences that create real impact.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Navigation</p>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-left text-sm text-white/50 hover:text-white transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Connect</p>
            <div className="flex gap-3">
              {[
                { icon: GitFork, href: profile.github },
                { icon: Globe, href: profile.linkedin },
                { icon: Mail, href: `mailto:${profile.email}` },
                { icon: Share2, href: profile.instagram },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="w-9 h-9 glass rounded-xl flex items-center justify-center text-white/40 hover:text-white border border-white/10 hover:border-white/20 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
          </p>
          <p className="text-xs text-white/25">
            Designed &amp; Built with ♥ in India
          </p>
        </div>
      </div>
    </footer>
  );
}
