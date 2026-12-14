import type { ComponentProps } from "react"
import { cn } from "../lib/utils"
import { Input } from "./input"

const controlStyles = "w-full rounded-lg border border-input bg-background px-3 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm"

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea data-slot="textarea"
      className={cn(controlStyles, "min-h-24 resize-y py-2 placeholder:text-muted-foreground", className)}
      {...props} />
  )
}

type NumberInputProps = Omit<ComponentProps<"input">, "value" | "onChange" | "type"> & {
  value: number | undefined
  onValueChange: (value: number) => void
}

export function NumberInput({ value, onValueChange, className, ...props }: NumberInputProps) {
  return (
    <Input type="number" inputMode="decimal" className={cn("h-10 rounded-lg tabular-nums", className)}
      {...props}
      value={value == null || Number.isNaN(value) ? "" : value}
      onChange={event => onValueChange(event.currentTarget.valueAsNumber)} />
  )
}

export type SelectOption<V extends string | number = string> = {
  value: V
  label: string
  disabled?: boolean
}

type SimpleSelectProps<V extends string | number> = Omit<ComponentProps<"select">, "value" | "onChange" | "multiple"> & {
  options: readonly SelectOption<V>[]
  value: V | null | undefined
  onValueChange: (value: V) => void
  placeholder?: string
}

export function SimpleSelect<V extends string | number>({
  options, value, onValueChange, placeholder, className, ...props
}: SimpleSelectProps<V>) {
  return (
    <select {...props} value={value ?? ""} className={cn(controlStyles, "h-10", className)}
      onChange={event => {
        const option = options.find(item => String(item.value) === event.currentTarget.value)
        if (option) onValueChange(option.value)
      }}>
      {placeholder && <option value="" disabled>{placeholder}</option>}
      {options.map(option => (
        <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>
      ))}
    </select>
  )
}
