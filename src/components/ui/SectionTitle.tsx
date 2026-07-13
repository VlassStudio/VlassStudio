"use client"

import { cn } from "@/lib/utils"
import { MotionReveal } from "./MotionReveal"

interface SectionTitleProps {
  label?: string
  headline: string
  subheadline?: string
  align?: "left" | "center"
  dark?: boolean
  className?: string
}

export function SectionTitle({
  label,
  headline,
  subheadline,
  align = "left",
  dark = false,
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {label && (
        <MotionReveal delay={0}>
          <span
            className={cn(
              "text-xs font-semibold tracking-[0.2em] uppercase",
              dark ? "text-blue-400" : "text-blue-600"
            )}
          >
            {label}
          </span>
        </MotionReveal>
      )}
      <MotionReveal delay={0.08}>
        <h2
          className={cn(
            "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]",
            dark ? "text-white" : "text-neutral-950",
            align === "center" && "max-w-3xl"
          )}
        >
          {headline}
        </h2>
      </MotionReveal>
      {subheadline && (
        <MotionReveal delay={0.16}>
          <p
            className={cn(
              "text-base md:text-lg leading-relaxed max-w-2xl",
              dark ? "text-neutral-400" : "text-neutral-500"
            )}
          >
            {subheadline}
          </p>
        </MotionReveal>
      )}
    </div>
  )
}
