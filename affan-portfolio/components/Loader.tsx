"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#050505" }}
        >
          {/* Orbs */}
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="orb w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ background: "radial-gradient(circle, rgba(79,70,229,0.3), transparent)" }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            {/* Logo mark */}
            <motion.div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white pulse-glow"
              style={{
                background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
                fontFamily: "Syne, sans-serif",
              }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 1.5, ease: "linear", repeat: 0 }}
            >
              A
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/50 text-sm font-medium tracking-widest uppercase"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Loading Portfolio
            </motion.p>

            {/* Progress bar */}
            <div className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #4F46E5, #06B6D4)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
