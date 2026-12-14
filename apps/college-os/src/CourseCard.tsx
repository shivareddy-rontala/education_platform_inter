import { Badge, Button, Card, cn } from "@workspace/ui"
import {
  Atom, Bookmark, Brain, CalendarDays, ChartNoAxesCombined,
  CodeXml, PenTool, Radical, type LucideIcon,
} from "lucide-react"
import type { Course } from "./courses"

const subjects: Record<Course["department"], [LucideIcon, string]> = {
  "Computer Science": [CodeXml, "bg-blue-100/80 text-blue-600"],
  Design: [PenTool, "bg-violet-100 text-violet-600"],
  Business: [ChartNoAxesCombined, "bg-emerald-100/75 text-emerald-700"],
  Mathematics: [Radical, "bg-orange-100/80 text-orange-600"],
  Psychology: [Brain, "bg-pink-100/80 text-pink-600"],
  Physics: [Atom, "bg-cyan-100/75 text-cyan-700"],
}

type CourseCardProps = {
  course: Course
  saved: boolean
  onToggle: () => void
}

export function BookmarkButton({ course, saved, onToggle }: CourseCardProps) {
  return (
    <Button variant="ghost" size="icon-sm" className={saved ? "text-primary" : "text-muted-foreground"}
      aria-pressed={saved} aria-label={`Bookmark ${course.title}`}
      title={saved ? "Remove bookmark" : "Save course"} onClick={onToggle}>
      <Bookmark className="size-[18px]" fill={saved ? "currentColor" : "none"} />
    </Button>
  )
}

export function CourseCard({ course, saved, onToggle }: CourseCardProps) {
  const { code, department, title, instructor, days, time, credits } = course
  const [Icon, colors] = subjects[department]

  return (
    <Card className="gap-0 p-5">
      <div className="flex items-center gap-3">
        <span className={cn("grid size-11 place-items-center rounded-xl", colors)}>
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="mr-auto text-meta font-semibold tracking-wide text-muted-foreground">{code}</span>
        <BookmarkButton course={course} saved={saved} onToggle={onToggle} />
      </div>
      <div className="mt-4 mb-5 grow">
        <h2 className="text-[19px] leading-snug font-semibold tracking-[-0.025em]">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{instructor}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
        <span className="flex items-center gap-2 text-[13px] text-muted-foreground">
          <CalendarDays className="size-4" aria-hidden="true" />
          {days} <span>·</span> {time}
        </span>
        <Badge variant="secondary" className="rounded-md">{credits} credits</Badge>
      </div>
    </Card>
  )
}
