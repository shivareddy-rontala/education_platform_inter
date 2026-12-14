import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { Card, CardContent } from "@workspace/ui"

type PageHeaderProps = { title: string; description?: ReactNode; actions?: ReactNode }

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-title font-semibold">{title}</h1>
        {description && <p className="mt-0.5 text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 max-sm:w-full max-sm:*:flex-1">{actions}</div>}
    </div>
  )
}

export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">{children}</div>
}

type StatCardProps = { label: string; value: ReactNode; icon: LucideIcon; hint?: ReactNode }

export function StatCard({ label, value, icon: Icon, hint }: StatCardProps) {
  return (
    <Card className="gap-0 py-3.5">
      <CardContent className="px-4">
        <div className="flex items-center justify-between gap-2 text-meta text-muted-foreground">
          {label}
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-linear-to-b from-accent to-primary/10 text-primary ring-1 ring-primary/10 ring-inset">
            <Icon className="size-[18px]" aria-hidden="true" />
          </span>
        </div>
        <div className="mt-0.5 text-3xl font-semibold tracking-tight tabular-nums">{value}</div>
        {hint && <p className="mt-0.5 text-meta text-muted-foreground">{hint}</p>}
      </CardContent>
    </Card>
  )
}
