"use client"


interface HeaderProps {
  title: string
  breadcrumbs?: string[]
}

export function Header({ title, breadcrumbs }: HeaderProps) {
  return (
    <header className="bg-background border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          {breadcrumbs && <nav className="text-sm text-neutral-800 mb-1 font-semibold">{breadcrumbs.join(" / ")}</nav>}
        </div>
      </div>
    </header>
  )
}
