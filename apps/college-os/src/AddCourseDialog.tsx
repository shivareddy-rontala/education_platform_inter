import { TextField, useCourseForm, type CourseFormData } from "@workspace/forms"
import { CustomButton, Dialog, DialogContent, DialogFooter, DialogHeader } from "@workspace/ui"
import { Plus } from "lucide-react"
import { useState } from "react"

function CourseForm({ onSubmit }: { onSubmit: (data: CourseFormData) => void }) {
  const { control, handleSubmit } = useCourseForm()

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <TextField control={control} name="title" label="Course title" required placeholder="Linear Algebra" />
      <TextField control={control} name="code" label="Course code" required placeholder="MATH 202" />
      <TextField control={control} name="instructor" label="Instructor" required placeholder="Dr. Michael Torres" />
      <DialogFooter>
        <Dialog.Close asChild>
          <CustomButton variant="secondary">Cancel</CustomButton>
        </Dialog.Close>
        <CustomButton type="submit" variant="primary">Submit</CustomButton>
      </DialogFooter>
    </form>
  )
}

export function AddCourseDialog() {
  const [open, setOpen] = useState(false)

  function submitCourse(formData: CourseFormData) {
    console.log("Add course", formData)
    setOpen(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <CustomButton variant="primary">
          <Plus aria-hidden="true" /> Add course
        </CustomButton>
      </Dialog.Trigger>
      <DialogContent>
        <DialogHeader>
          <Dialog.Title className="text-base leading-none font-semibold">Add course</Dialog.Title>
          <Dialog.Description className="text-muted-foreground">All three fields are required.</Dialog.Description>
        </DialogHeader>
        <CourseForm onSubmit={submitCourse} />
      </DialogContent>
    </Dialog.Root>
  )
}
