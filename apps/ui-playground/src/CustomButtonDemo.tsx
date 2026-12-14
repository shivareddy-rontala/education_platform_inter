import { CustomButton, type CustomButtonProps } from "@workspace/ui/components/custom-button"
import { useState } from "react"

const labels = {
  primary: "Primary",
  secondary: "Secondary",
  outline: "Outline",
  danger: "Danger",
} as const

export function CustomButtonDemo() {
  const [variant, setVariant] = useState<keyof typeof labels>("primary")
  const [size, setSize] = useState<CustomButtonProps["size"]>("md")
  const [disabled, setDisabled] = useState(false)

  return (
    <>
      <div className="flex items-center gap-4 text-sm">
        <label className="flex items-center gap-2">
          Size
          <select
            className="rounded-md border bg-background px-2 py-1"
            value={size}
            onChange={event => setSize(event.target.value as CustomButtonProps["size"])}
          >
            <option value="sm">Small</option>
            <option value="md">Medium</option>
            <option value="lg">Large</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="size-4 accent-primary" checked={disabled}
            onChange={event => setDisabled(event.target.checked)} />
          Disabled
        </label>
      </div>
      <div className="flex min-h-28 flex-wrap items-center justify-center gap-3 rounded-lg bg-muted p-4">
        {(Object.keys(labels) as (keyof typeof labels)[]).map(key => (
          <CustomButton key={key} variant={key} size={size} disabled={disabled}
            onClick={() => setVariant(key)}>
            {labels[key]}
          </CustomButton>
        ))}
      </div>
      <code aria-live="polite" className="block rounded-lg bg-slate-900 px-4 py-3 text-sm text-blue-100">
        {`<CustomButton variant="${variant}" size="${size}"${disabled ? " disabled" : ""}>${labels[variant]}</CustomButton>`}
      </code>
    </>
  )
}
