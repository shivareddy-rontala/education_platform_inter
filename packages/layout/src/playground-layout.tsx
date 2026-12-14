import type { ReactNode } from "react"

export type PlaygroundGroup = {
  title: string
  items: readonly { id: string; name: string; path: string; demo: ReactNode }[]
}

type PlaygroundLayoutProps = {
  title: string
  description?: ReactNode
  groups: readonly PlaygroundGroup[]
}

export function PlaygroundLayout({ title, description, groups }: PlaygroundLayoutProps) {
  return (
    <div className="flex min-h-svh bg-surface text-sm">
      <nav aria-label="Component index" className="sticky top-0 hidden h-svh w-64 shrink-0 overflow-y-auto border-r bg-background p-4 lg:block">
        <div className="mb-4 font-semibold">{title}</div>
        {groups.map(group => (
          <div key={group.title} className="mb-4">
            <div className="mb-1 text-xs font-medium text-muted-foreground">{group.title}</div>
            <ul className="space-y-0.5">
              {group.items.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="block rounded px-2 py-1 hover:bg-muted">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <main className="mx-auto w-full max-w-5xl min-w-0 space-y-10 p-4 sm:p-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {description && <p className="text-muted-foreground">{description}</p>}
        </header>
        {groups.map(group => (
          <div key={group.title} className="space-y-5">
            <h2 className="text-lg font-semibold">{group.title}</h2>
            {group.items.map(item => (
              <section id={item.id} key={item.id} className="scroll-mt-6 rounded-xl border bg-background">
                <header className="flex flex-wrap items-baseline justify-between gap-2 border-b px-5 py-3">
                  <h3 className="font-semibold">{item.name}</h3>
                  <code className="text-xs break-all text-muted-foreground">{item.path}</code>
                </header>
                <div className="space-y-4 p-5">{item.demo}</div>
              </section>
            ))}
          </div>
        ))}
      </main>
    </div>
  )
}
