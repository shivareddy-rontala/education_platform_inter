import { z } from "@workspace/forms"

const courseSchema = z.object({
  code: z.string(),
  department: z.enum([
    "Computer Science", "Design", "Business", "Mathematics", "Psychology", "Physics",
  ]),
  title: z.string(),
  instructor: z.string(),
  days: z.string(),
  time: z.string(),
  credits: z.number().int().positive(),
})

export type Course = z.infer<typeof courseSchema>

export async function getCourses() {
  const response = await fetch("/courses.json")
  if (!response.ok) throw new Error("Could not load courses")
  return courseSchema.array().parse(await response.json())
}

const storageKey = "college-os:saved-courses"

export function loadSaved(): string[] {
  try {
    const value = localStorage.getItem(storageKey)
    if (value) return z.array(z.string()).parse(JSON.parse(value))
  } catch {
    // Use the sample selections if storage is unavailable or malformed.
  }
  return ["CS 201", "PSY 101"]
}

export function storeSaved(codes: string[]) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(codes))
  } catch {
    // Bookmarks still work in memory when browser storage is disabled.
  }
}
