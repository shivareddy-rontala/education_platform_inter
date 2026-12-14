import type { ComponentProps, ReactNode } from "react"
import { cn } from "../lib/utils"

export function RequiredMark() {
  return <span aria-hidden="true" className="text-destructive">*</span>
}

export function Field({ className, ...props }: ComponentProps<"div">) {
  return (
    <div role="group" data-slot="field"
      className={cn("grid min-w-0 content-start gap-2 data-[invalid=true]:[&_label]:text-destructive [&_input]:h-9 [&_select]:h-9 [&_input]:rounded-lg", className)}
      {...props} />
  )
}

export function FieldLabel({ required, children, className, ...props }: ComponentProps<"label"> & { required?: boolean }) {
  return (
    <label data-slot="field-label" className={cn("flex items-center gap-1 text-sm font-medium", className)} {...props}>
      {children}
      {required && <RequiredMark />}
    </label>
  )
}

export function FieldDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="field-description" className={cn("text-sm text-muted-foreground", className)} {...props} />
}

export function FieldError({ children, className, ...props }: ComponentProps<"p">) {
  if (!children) return null
  return (
    <p role="alert" data-slot="field-error" className={cn("text-sm text-destructive", className)} {...props}>
      {children}
    </p>
  )
}

export function FieldSuffix({ children, suffix }: { children: ReactNode; suffix: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      {children}
      <span className="shrink-0 text-sm text-muted-foreground">{suffix}</span>
    </div>
  )
}
