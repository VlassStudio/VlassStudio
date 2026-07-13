"use client"

import { cn } from "@/lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  as?: "button" | "a"
  href?: string
  external?: boolean
}

export function Button({
  variant = "primary",
  size = "md",
  as = "button",
  href,
  external,
  children,
  className,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 cursor-pointer select-none whitespace-nowrap"

  const variants = {
    primary:
      "bg-neutral-950 text-white hover:bg-neutral-800 active:scale-[0.98]",
    outline:
      "border border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white active:scale-[0.98]",
    ghost:
      "text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 active:scale-[0.98]",
  }

  const sizes = {
    sm: "px-4 py-2 text-sm gap-1.5",
    md: "px-6 py-3 text-sm gap-2",
    lg: "px-8 py-4 text-base gap-2",
  }

  const classes = cn(base, variants[variant], sizes[size], className)

  if (as === "a" || href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export function ButtonDark({
  variant = "primary",
  size = "md",
  as = "button",
  href,
  external,
  children,
  className,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 cursor-pointer select-none whitespace-nowrap"

  const variants = {
    primary:
      "bg-white text-neutral-950 hover:bg-neutral-100 active:scale-[0.98]",
    outline:
      "border border-white/30 text-white hover:border-white hover:bg-white/10 active:scale-[0.98]",
    ghost: "text-neutral-400 hover:text-white hover:bg-white/10 active:scale-[0.98]",
  }

  const sizes = {
    sm: "px-4 py-2 text-sm gap-1.5",
    md: "px-6 py-3 text-sm gap-2",
    lg: "px-8 py-4 text-base gap-2",
  }

  const classes = cn(base, variants[variant], sizes[size], className)

  if (as === "a" || href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
