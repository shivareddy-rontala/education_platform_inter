import { useQuery } from "@tanstack/react-query"
import { useForm } from "@workspace/forms"
import { AppShell, PageHeader, StatCard, StatGrid } from "@workspace/layout"
import { Button, Card, Input } from "@workspace/ui"
import {
  Bookmark, BookOpen, Building2, ChevronDown, GraduationCap, LayoutGrid,
  List, Search, X,
} from "lucide-react"
import { useState } from "react"
import { Link, useMatch } from "react-router"
import { AddCourseDialog } from "./AddCourseDialog"
import { BookmarkButton, CourseCard } from "./CourseCard"
import { getCourses, loadSaved, storeSaved, type Course } from "./courses"

function CourseTable({ courses, saved, toggleSaved }: {
  courses: Course[]
  saved: string[]
  toggleSaved: (code: string) => void
}) {
  return (
    <div className="overflow-x-auto">
      <table aria-label="Courses" className="w-full text-left text-[13.5px] [&_td]:px-4 [&_td]:py-3 [&_th]:px-4">
        <thead className="h-10 border-b bg-muted/60 text-[11px] tracking-wider text-muted-foreground uppercase">
          <tr>
            <th scope="col">Course</th>
            <th scope="col" className="hidden @4xl:table-cell">Department</th>
            <th scope="col" className="hidden @3xl:table-cell">Instructor</th>
            <th scope="col" className="hidden @lg:table-cell">Schedule</th>
            <th scope="col" className="text-center">Credits</th>
            <th scope="col" className="text-right">Save</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {courses.map(course => (
            <tr key={course.code} className="hover:bg-accent/60">
              <td>
                <div className="font-semibold">{course.title}</div>
                <div className="text-xs text-muted-foreground">{course.code}
                  <span className="@4xl:hidden"> · {course.department}</span>
                </div>
                <div className="text-xs text-muted-foreground @3xl:hidden">{course.instructor}</div>
                <div className="text-xs text-muted-foreground @lg:hidden">{course.days} · {course.time}</div>
              </td>
              <td className="hidden @4xl:table-cell">{course.department}</td>
              <td className="hidden @3xl:table-cell">{course.instructor}</td>
              <td className="hidden tabular-nums @lg:table-cell">{course.days} · {course.time}</td>
              <td className="text-center tabular-nums">{course.credits}</td>
              <td className="text-right">
                <BookmarkButton course={course} saved={saved.includes(course.code)} onToggle={() => toggleSaved(course.code)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function App() {
  const savedOnly = !!useMatch("/saved")
  const title = savedOnly ? "Saved courses" : "Course catalog"
  const [saved, setSaved] = useState(loadSaved)
  const [list, setList] = useState(true)
  const { register, watch, reset, setValue } = useForm({
    defaultValues: { search: "", department: "" },
  })
  const { search, department } = watch()
  const query = search.trim().toLowerCase()
  const { data: courses = [], isPending, isError, refetch } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
    staleTime: Infinity,
  })
  const savedCourses = courses.filter(course => saved.includes(course.code))
  const scope = savedOnly ? savedCourses : courses
  const departments = [...new Set(courses.map(course => course.department))].sort()
  const matches = scope.filter(course =>
    (!department || course.department === department) &&
    [course.title, course.code, course.instructor, course.department]
      .some(text => text.toLowerCase().includes(query))
  )
  const ready = !isPending && !isError

  function toggleSaved(code: string) {
    const next = saved.includes(code) ? saved.filter(id => id !== code) : [...saved, code]
    setSaved(next)
    storeSaved(next)
  }

  return (
    <AppShell
      appName="College OS"
      title={title}
      logo={GraduationCap}
      storageKey="college-os:sidebar"
      navigation={[
        { to: "/", label: "Course catalog", icon: BookOpen },
        { to: "/saved", label: "Saved courses", icon: Bookmark, badge: saved.length },
      ]}
      profile={{ initials: "AM", label: "Fall 2026" }}
    >
      <PageHeader title={title}
        description={savedOnly ? "Review the courses you’ve bookmarked." : "Explore available courses and save your favorites."}
        actions={!savedOnly && <AddCourseDialog />} />
      <StatGrid>
        <StatCard label="Total courses" value={ready ? courses.length : "–"} icon={BookOpen} />
        <StatCard label="Departments" value={ready ? departments.length : "–"} icon={Building2} />
        <StatCard label="Saved courses" value={ready ? savedCourses.length : "–"} icon={Bookmark} />
        <StatCard label="Saved credits" value={ready ? savedCourses.reduce((sum, course) => sum + course.credits, 0) : "–"} icon={GraduationCap} />
      </StatGrid>
      <div className="@container">
        <Card className="gap-0 overflow-hidden py-0">
          <div className="flex flex-wrap items-center gap-3 border-b p-4" role="search">
            <div className="relative w-full @2xl:max-w-sm @2xl:flex-1">
              <Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input {...register("search")} aria-label="Search courses"
                placeholder="Search by course, code, or instructor" className="px-9" />
              {search && (
                <Button variant="ghost" size="icon-sm" className="absolute top-0.5 right-1"
                  aria-label="Clear search" onClick={() => setValue("search", "")}><X /></Button>
              )}
            </div>
            <div className="relative min-w-0 flex-1 @2xl:flex-none">
              <select {...register("department")} aria-label="Department"
                className="h-9 w-full cursor-pointer appearance-none truncate rounded-md border border-input pr-8 pl-3 font-medium shadow-xs focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none @2xl:w-46">
                <option value="">All departments</option>
                {departments.map(name => <option key={name}>{name}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute top-2.5 right-3 size-4 text-muted-foreground" />
            </div>
            <span role="status" className="ml-auto hidden text-meta text-muted-foreground @3xl:block">
              {ready && `${matches.length} ${matches.length === 1 ? "course" : "courses"}`}
            </span>
            <div role="group" aria-label="View" className="flex rounded-md border border-input p-0.5 shadow-xs">
              {([LayoutGrid, List] as const).map((Icon, index) => (
                <Button key={index} variant="ghost" size="icon-sm"
                  className="size-[30px] text-muted-foreground aria-pressed:bg-accent aria-pressed:text-primary"
                  aria-label={index ? "List view" : "Grid view"} aria-pressed={list === Boolean(index)}
                  onClick={() => setList(Boolean(index))}><Icon /></Button>
              ))}
            </div>
          </div>
          {isPending ? (
            <p className="p-8 text-center" role="status">Loading courses…</p>
          ) : isError ? (
            <div className="p-8 text-center" role="alert">Couldn’t load courses. <Button onClick={() => refetch()}>Try again</Button></div>
          ) : matches.length ? (
            list ? <CourseTable courses={matches} saved={saved} toggleSaved={toggleSaved} /> : (
              <section aria-label="Courses" className="grid gap-4 bg-surface p-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
                {matches.map(course => (
                  <CourseCard key={course.code} course={course} saved={saved.includes(course.code)}
                    onToggle={() => toggleSaved(course.code)} />
                ))}
              </section>
            )
          ) : (
            <div className="space-y-4 py-12 text-center">
              {query || department ? (
                <>
                  <p>No courses match your filters.</p>
                  <Button onClick={() => reset()}>Clear filters</Button>
                </>
              ) : (
                <>
                  <p>You haven’t saved any courses yet.</p>
                  <Button asChild><Link to="/">Browse courses</Link></Button>
                </>
              )}
            </div>
          )}
        </Card>
      </div>
    </AppShell>
  )
}
