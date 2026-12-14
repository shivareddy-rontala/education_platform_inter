import { PanelLeft, X } from "lucide-react"
import { Button, Dialog, cn } from "@workspace/ui"
import { useEffect, useState, type ReactNode } from "react"
import { useLocation } from "react-router"
import { AppSidebar, type AppSidebarProps } from "./app-sidebar"

export type AppShellProps = Omit<AppSidebarProps, "collapsed" | "close"> & {
  title: string
  children: ReactNode
  storageKey?: string
}

export function AppShell({ title, children, storageKey = "sidebar_state", ...sidebar }: AppShellProps) {
  const { pathname } = useLocation()
  const { appName } = sidebar
  useEffect(() => {
    document.title = `${appName} · ${title}`
    window.scrollTo(0, 0)
  }, [appName, pathname, title])

  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(() => {
    try { return localStorage.getItem(storageKey) === "collapsed" }
    catch { return false }
  })
  const close = () => setMobileOpen(false)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)")
    desktop.addEventListener("change", close)
    return () => desktop.removeEventListener("change", close)
  }, [])

  function toggleSidebar() {
    setCollapsed(!collapsed)
    try { localStorage.setItem(storageKey, collapsed ? "expanded" : "collapsed") }
    catch { /* The toggle still works without persistent storage. */ }
  }

  return (
    <div className="flex min-h-svh bg-surface text-sm">
      <aside id="desktop-sidebar" className={cn(
        "sticky top-0 hidden h-svh shrink-0 flex-col border-r md:flex",
        collapsed ? "w-12" : "w-64",
      )}>
        <AppSidebar {...sidebar} collapsed={collapsed} close={close} />
      </aside>
      <div className="min-w-0 flex-1">
        <header data-slot="app-header" className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b px-4">
          <Button variant="ghost" size="icon-sm" className="hidden md:inline-flex" aria-label="Toggle navigation"
            aria-controls="desktop-sidebar" aria-expanded={!collapsed} onClick={toggleSidebar}>
            <PanelLeft />
          </Button>
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open navigation"><PanelLeft /></Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" />
              <Dialog.Content aria-describedby={undefined} className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[90vw] flex-col bg-surface text-sm shadow-xl">
                <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                <AppSidebar {...sidebar} collapsed={false} close={close} />
                <Dialog.Close asChild>
                  <Button variant="ghost" size="icon-sm" className="absolute top-4 right-3" aria-label="Close navigation"><X /></Button>
                </Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <span aria-hidden="true" className="mx-1 h-5 border-l" />
          <nav aria-label="Breadcrumb" className="min-w-0 flex-1 truncate font-semibold">
            <span aria-current="page">{title}</span>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-page px-4 pt-6 pb-12 md:px-7">{children}</main>
      </div>
    </div>
  )
}
