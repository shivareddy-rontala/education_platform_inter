import {
  NumberField, SelectField, TextareaField, TextField, useForm, z, zodResolver,
} from "@workspace/forms"
import { CustomButton } from "@workspace/ui"
import { useState } from "react"

const schema = z.object({
  title: z.string().trim().min(1, "Enter a course title."),
  credits: z.number({ error: "Enter the credits." }).int("Use a whole number.").positive("Credits must be positive."),
  department: z.string().min(1, "Choose a department."),
  notes: z.string().trim().max(200, "Keep notes within 200 characters."),
})

type Values = z.infer<typeof schema>

export function FormFieldsDemo() {
  const [preview, setPreview] = useState<Values>()
  const { control, handleSubmit, reset } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { title: "", credits: Number.NaN, department: "", notes: "" },
  })

  return (
    <form noValidate className="grid max-w-2xl gap-4 sm:grid-cols-2"
      onChange={() => setPreview(undefined)}
      onSubmit={handleSubmit(values => setPreview(values))}>
      <TextField control={control} name="title" label="Course title" required placeholder="Linear Algebra" />
      <NumberField control={control} name="credits" label="Course credits" required min={1} placeholder="4" suffix="credits" />
      <SelectField control={control} name="department" label="Department" required
        placeholder="Choose a department"
        options={["Computer Science", "Design", "Mathematics"].map(value => ({ value, label: value }))} />
      <TextareaField control={control} name="notes" label="Notes" description="Up to 200 characters." />
      <div className="flex gap-3 sm:col-span-2">
        <CustomButton type="submit">Validate form</CustomButton>
        <CustomButton variant="secondary" onClick={() => { reset(); setPreview(undefined) }}>Reset</CustomButton>
      </div>
      {preview && (
        <pre role="status" className="overflow-auto rounded-lg bg-slate-900 p-4 text-sm text-blue-100 sm:col-span-2">
          {JSON.stringify(preview, null, 2)}
        </pre>
      )}
    </form>
  )
}
