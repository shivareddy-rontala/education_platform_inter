import { Badge, cn } from "@workspace/ui"
import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { Link, NavLink } from "react-router"

export type AppSidebarProps = {
  appName: string
  logo: LucideIcon
  home?: string
  navigation: readonly { to: string; label: string; icon: LucideIcon; badge?: ReactNode }[]
  profile?: { initials: string; label: string }
  collapsed: boolean
  close: () => void
}

export function AppSidebar({
  appName, logo: Logo, home = "/", navigation, profile, collapsed, close,
}: AppSidebarProps) {
  return (
    <>
      <Link to={home} onClick={close} aria-label={`${appName} home`}
        className={cn("flex h-16 items-center gap-2 font-semibold", collapsed ? "justify-center" : "px-4")}>
        <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
          <Logo size={18} />
        </span>
        {!collapsed && appName}
      </Link>
      <nav className="flex-1 space-y-1 overflow-y-auto p-2" aria-label="Main navigation">
        {navigation.map(({ to, label, icon: Icon, badge }) => (
          <NavLink key={to} to={to} end onClick={close} title={label} aria-label={label}
            className={cn(
              "flex h-9 items-center gap-2 rounded-lg font-medium text-secondary-foreground hover:bg-black/5",
              "aria-[current=page]:bg-background aria-[current=page]:font-semibold aria-[current=page]:text-primary aria-[current=page]:shadow-sm aria-[current=page]:ring-1 aria-[current=page]:ring-foreground/5",
              collapsed ? "justify-center" : "px-2",
            )}>
            <Icon size={16} />
            {!collapsed && label}
            {!collapsed && badge != null && <Badge variant="secondary" className="ml-auto">{badge}</Badge>}
          </NavLink>
        ))}
      </nav>
      {profile && (
        <footer className={cn("flex items-center gap-2 border-t py-4", collapsed ? "justify-center" : "px-4")}>
          <span title={`${profile.initials} · ${profile.label}`}
            className="grid size-8 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
            {profile.initials}
          </span>
          {!collapsed && <span className="text-meta text-muted-foreground">{profile.label}</span>}
        </footer>
      )}
    </>
  )
}
