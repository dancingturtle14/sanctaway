import { useState } from 'react'
import type { Route } from '../types'
import { shellChrome } from '../lib/senso-ji-i18n'
import { Link, useRouter } from '../lib/router'

function PrimaryItems({
  layout,
  onNavigate,
}: {
  layout: 'bar' | 'drawer'
  onNavigate?: () => void
}) {
  const { route } = useRouter()
  const locale = route.name === 'temple' || route.name === 'temple-tour' ? route.locale : undefined
  const templeId = route.name === 'temple' || route.name === 'temple-tour' ? route.id : undefined
  const chrome = shellChrome(locale, templeId)
  const linkClass =
    layout === 'bar'
      ? 'relative pb-0.5 text-sm font-medium no-underline'
      : 'px-1 py-2.5 text-sm font-medium no-underline'

  return (
    <>
      <NavLink to={{ name: 'slow-living' }} label="Slow Living" active={route.name === 'slow-living' || route.name === 'city'} className={linkClass} onNavigate={onNavigate} bar={layout === 'bar'} />
      <NavLink to={{ name: 'calculator' }} label="Calculator" active={route.name === 'calculator'} className={linkClass} onNavigate={onNavigate} bar={layout === 'bar'} />
      <NavLink to={{ name: 'explore' }} label={chrome?.nav_explore ?? "Sacred Places"} active={route.name === 'explore'} className={linkClass} onNavigate={onNavigate} bar={layout === 'bar'} />
      <NavLink to={{ name: 'contribute' }} label="Contribute" active={route.name === 'contribute'} className={linkClass} onNavigate={onNavigate} bar={layout === 'bar'} />
      <NavLink to={{ name: 'about' }} label={chrome?.nav_about ?? "About"} active={route.name === 'about'} className={linkClass} onNavigate={onNavigate} bar={layout === 'bar'} />
    </>
  )
}

function NavLink({
  to,
  label,
  active,
  className,
  onNavigate,
  bar,
}: {
  to: Route
  label: string
  active: boolean
  className: string
  onNavigate?: () => void
  bar: boolean
}) {
  return (
    <Link
      to={to}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={`${className} transition-colors duration-150 ease-out ${
        active ? 'text-ink' : bar ? 'text-ink-muted hover:text-ink' : 'hover:text-cinnabar'
      }`}
    >
      {label}
      {active && bar ? (
        <span className="absolute inset-x-0 -bottom-0.5 h-px bg-cinnabar" aria-hidden="true" />
      ) : null}
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link to={{ name: 'home' }} className="group flex items-baseline gap-2 no-underline">
          <span className="font-display text-2xl font-medium tracking-normal text-ink sm:text-[1.65rem]">
            SanctaWay
          </span>
          <span className="hidden text-[0.65rem] font-medium uppercase text-ink-muted sm:inline">
            Slow Living
          </span>
        </Link>

        <nav className="hidden items-center gap-6 sm:flex" aria-label="Primary">
          <PrimaryItems layout="bar" />
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center border border-line sm:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-14 z-30 max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-paper-deep px-4 py-3 sm:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <PrimaryItems layout="drawer" onNavigate={close} />
          </nav>
        </div>
      ) : null}
    </header>
  )
}
