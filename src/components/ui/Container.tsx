import { cn } from "@/lib/utils"

interface ContainerProps {
  children: React.ReactNode
  className?: string
  size?: "sm" | "md" | "lg" | "xl" | "full"
}

export function Container({ children, className, size = "xl" }: ContainerProps) {
  const sizes = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-none",
    full: "max-w-none",
  }

  return (
    <div className={cn("mx-auto w-full px-5 md:px-12 lg:px-20", sizes[size], className)}>
      {children}
    </div>
  )
}
