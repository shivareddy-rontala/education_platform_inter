import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

export const courseFormSchema = z.object({
  title: z.string().trim().min(1, "Enter a course title."),
  code: z.string().trim().min(1, "Enter a course code."),
  instructor: z.string().trim().min(1, "Enter the instructor’s name."),
})

export type CourseFormData = z.infer<typeof courseFormSchema>

export function useCourseForm() {
  return useForm<CourseFormData>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: { title: "", code: "", instructor: "" },
  })
}
