"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative"
      style={{ background: "#050505" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(79,70,229,0.12), transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        <span
          className="text-9xl font-black"
          style={{
            fontFamily: "Syne, sans-serif",
            background: "linear-gradient(135deg, #4F46E5, #7C3AED, #06B6D4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          404
        </span>
        <h1
          className="text-2xl font-bold text-white"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Looks like you&apos;ve wandered off the path.
        </h1>
        <p className="text-white/50 max-w-sm">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all"
          style={{
            background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
            boxShadow: "0 0 30px rgba(79,70,229,0.35)",
          }}
        >
          Return Home
        </Link>
      </motion.div>
    </div>
  );
}
