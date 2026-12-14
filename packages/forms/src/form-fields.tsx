import {
  Field, FieldDescription, FieldError, FieldLabel, FieldSuffix,
  Input, NumberInput, SimpleSelect, Textarea, type SelectOption,
} from "@workspace/ui"
import { useId, type ComponentProps, type ReactNode } from "react"
import {
  Controller, type Control, type ControllerRenderProps, type FieldPath, type FieldValues,
} from "react-hook-form"

type FieldProps<T extends FieldValues> = {
  control: Control<T>
  name: FieldPath<T>
  label: ReactNode
  description?: ReactNode
  required?: boolean
  disabled?: boolean
  className?: string
}

type BoundControl<T extends FieldValues> = ControllerRenderProps<T> & {
  id: string
  required?: boolean
  "aria-invalid": boolean
  "aria-describedby"?: string
}

function ControlledField<T extends FieldValues>({
  control, name, label, description, required, disabled, className, children,
}: FieldProps<T> & { children: (props: BoundControl<T>) => ReactNode }) {
  const id = useId()
  return (
    <Controller control={control} name={name} disabled={disabled}
      render={({ field, fieldState }) => {
        const message = fieldState.error?.message
        const describedBy = [
          description && `${id}-description`,
          message && `${id}-error`,
        ].filter(Boolean).join(" ")

        return (
          <Field data-invalid={fieldState.invalid} className={className}>
            <FieldLabel htmlFor={id} required={required}>{label}</FieldLabel>
            {children({
              ...field, id, required,
              "aria-invalid": fieldState.invalid,
              "aria-describedby": describedBy || undefined,
            })}
            {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
            <FieldError id={`${id}-error`}>{message}</FieldError>
          </Field>
        )
      }}
    />
  )
}

type ManagedProps = "name" | "id" | "value" | "defaultValue" | "onChange" | "onBlur" | "ref" | "children"

export function TextField<T extends FieldValues>({
  control, name, label, description, required, disabled, className, ...input
}: FieldProps<T> & Omit<ComponentProps<typeof Input>, ManagedProps>) {
  return (
    <ControlledField {...{ control, name, label, description, required, disabled, className }}>
      {field => <Input {...input} {...field} value={field.value ?? ""} />}
    </ControlledField>
  )
}

export function NumberField<T extends FieldValues>({
  control, name, label, description, required, disabled, className, suffix, ...input
}: FieldProps<T> & Omit<ComponentProps<typeof NumberInput>, ManagedProps | "onValueChange"> & { suffix?: ReactNode }) {
  return (
    <ControlledField {...{ control, name, label, description, required, disabled, className }}>
      {({ onChange, ...field }) => {
        const element = <NumberInput {...input} {...field} onValueChange={onChange} />
        return suffix ? <FieldSuffix suffix={suffix}>{element}</FieldSuffix> : element
      }}
    </ControlledField>
  )
}

export function SelectField<T extends FieldValues>({
  options, placeholder, ...props
}: FieldProps<T> & { options: readonly SelectOption<string | number>[]; placeholder?: string }) {
  return (
    <ControlledField {...props}>
      {({ onChange, ...field }) => (
        <SimpleSelect {...field} options={options} placeholder={placeholder} onValueChange={onChange} />
      )}
    </ControlledField>
  )
}

export function TextareaField<T extends FieldValues>({
  control, name, label, description, required, disabled, className, ...textarea
}: FieldProps<T> & Omit<ComponentProps<typeof Textarea>, ManagedProps>) {
  return (
    <ControlledField {...{ control, name, label, description, required, disabled, className }}>
      {field => <Textarea {...textarea} {...field} value={field.value ?? ""} />}
    </ControlledField>
  )
}
