"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, textarea, select, summary, label"

export function CustomCursor() {
  const [hovering, setHovering] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 700, damping: 40, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 700, damping: 40, mass: 0.4 })

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return

    let lastHovering = false

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)

      const isHovering = !!(e.target as HTMLElement).closest(INTERACTIVE_SELECTOR)
      if (isHovering !== lastHovering) {
        lastHovering = isHovering
        setHovering(isHovering)
      }
    }

    document.addEventListener("mousemove", onMove)
    return () => document.removeEventListener("mousemove", onMove)
  }, [x, y])

  const sharedPosition = {
    x: springX,
    y: springY,
    translateX: "-50%",
    translateY: "-50%",
  }

  return (
    <>
      {/* Dot — always visible at the exact pointer position */}
      <motion.div
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-blue-500"
        style={{ ...sharedPosition, width: 8, height: 8 }}
      />

      {/* Ring — grows further around the dot when hovering an interactive element */}
      <motion.div
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border-2 border-blue-500"
        style={{
          ...sharedPosition,
          boxShadow: hovering ? "0 0 16px rgba(59,130,246,0.3)" : "0 0 8px rgba(59,130,246,0.15)",
        }}
        animate={{
          width: hovering ? 56 : 40,
          height: hovering ? 56 : 40,
          opacity: hovering ? 0.95 : 0.7,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      />
    </>
  )
}
