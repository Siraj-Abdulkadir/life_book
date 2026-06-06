import type { ButtonHTMLAttributes, ReactNode } from "react"
import { cn } from "@/lib/cn"

type Variant = "primary" | "secondary" | "ghost" | "danger"
type Size = "sm" | "md" | "lg"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-midnight hover:bg-gold-light focus-visible:ring-gold shadow-lg shadow-gold/20",
  secondary:
    "bg-teal text-alabaster hover:bg-teal-light focus-visible:ring-teal-light ring-1 ring-inset ring-teal-light/40",
  ghost:
    "bg-transparent text-alabaster-muted hover:bg-teal/30 hover:text-alabaster focus-visible:ring-teal-light",
  danger:
    "bg-transparent text-red-300 hover:bg-red-500/15 focus-visible:ring-red-400 ring-1 ring-inset ring-red-400/30",
}

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm rounded-lg",
  md: "h-11 px-5 text-sm rounded-xl",
  lg: "h-14 px-7 text-base rounded-2xl",
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
