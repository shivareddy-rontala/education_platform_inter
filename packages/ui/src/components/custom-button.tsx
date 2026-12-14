import type { ComponentProps } from "react"
import { cn } from "../lib/utils"
import { Button } from "./button"

const variants = {
  primary: "default",
  secondary: "secondary",
  outline: "outline",
  danger: "destructive",
} as const

const sizes = { sm: "sm", md: "default", lg: "lg" } as const

export type CustomButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export function CustomButton({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: CustomButtonProps) {
  return (
    <Button
      type={type}
      variant={variants[variant]}
      size={sizes[size]}
      className={cn(
        "rounded-lg font-semibold",
        variant === "secondary" && "bg-accent text-accent-foreground hover:bg-blue-100",
        variant === "outline" && "border-primary text-primary",
        className,
      )}
      {...props}
    />
  )
}
