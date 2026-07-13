"use client"

import { motion } from "framer-motion"

export function AuroraBackground() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: -1, background: "#ffffff" }}
    >
      {/* Dot texture */}
      <div
        className="absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage: "radial-gradient(circle, #000 0.8px, transparent 0.8px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Blue — near top */}
      <motion.div
        className="absolute"
        style={{
          width: 640, height: 380,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(59,130,246,0.52) 0%, transparent 70%)",
          top: "-2%", left: "-10%",
          filter: "blur(80px)",
        }}
        animate={{ x: [0, 42, -22, 0], y: [0, 26, -16, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Indigo — upper third */}
      <motion.div
        className="absolute"
        style={{
          width: 540, height: 320,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(99,102,241,0.40) 0%, transparent 70%)",
          top: "18%", right: "-8%",
          filter: "blur(90px)",
        }}
        animate={{ x: [0, -32, 16, 0], y: [0, -28, 22, 0] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Violet — mid page */}
      <motion.div
        className="absolute"
        style={{
          width: 480, height: 300,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(139,92,246,0.32) 0%, transparent 70%)",
          top: "42%", left: "22%",
          filter: "blur(100px)",
        }}
        animate={{ x: [0, 28, -20, 0], y: [0, -22, 14, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Blue — lower third */}
      <motion.div
        className="absolute"
        style={{
          width: 400, height: 260,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(59,130,246,0.28) 0%, transparent 70%)",
          top: "62%", right: "4%",
          filter: "blur(85px)",
        }}
        animate={{ x: [0, -22, 14, 0], y: [0, 16, -12, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />

      {/* Indigo — near bottom */}
      <motion.div
        className="absolute"
        style={{
          width: 460, height: 300,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(99,102,241,0.30) 0%, transparent 70%)",
          bottom: "4%", left: "8%",
          filter: "blur(95px)",
        }}
        animate={{ x: [0, 24, -18, 0], y: [0, -20, 16, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
    </div>
  )
}
