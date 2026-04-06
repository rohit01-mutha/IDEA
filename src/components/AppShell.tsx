import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

type Props = {
  children: ReactNode
}

const navItems = [
  { to: '/feed', label: 'Feed' },
  { to: '/countries', label: 'Countries' },
  { to: '/conflicts', label: 'Conflicts' },
  { to: '/analysis', label: 'Analysis' },
] as const

function cx(...parts: Array<string | false | undefined | null>) {
  return parts.filter(Boolean).join(' ')
}

export function AppShell({ children }: Props) {
  return (
    <div className="min-h-screen bg-[#0b0c10] text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <header className="sticky top-0 z-50 -mx-4 px-4 pt-3 backdrop-blur supports-[backdrop-filter]:bg-[#0b0c10]/70">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-3">
              <div className="text-xl font-semibold tracking-tight">
                <span className="text-zinc-100">Geo</span>
                <span className="text-emerald-400">Politica</span>
              </div>
            </div>

            <nav className="hidden items-center gap-2 md:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cx(
                      'rounded-full px-4 py-2 text-sm font-medium transition',
                      isActive
                        ? 'bg-white text-zinc-900'
                        : 'bg-white/5 text-zinc-200 hover:bg-white/10',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden text-xs text-zinc-400 md:block">
                {new Date().toLocaleDateString(undefined, {
                  weekday: 'short',
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}
              </div>
              <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500/80 text-sm font-semibold text-zinc-900">
                R
              </div>
            </div>
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-white/5">
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="text-xs font-semibold text-zinc-300">
                BREAKING
              </div>
              <div className="h-1 w-1 rounded-full bg-emerald-400" />
              <div className="relative flex-1 overflow-hidden">
                <div className="animate-[ticker_22s_linear_infinite] whitespace-nowrap text-sm text-zinc-300">
                  India–Pakistan border tensions escalate after LOC incident • EU
                  summit reaches agreement on migration framework • Oil prices
                  rise amid shipping disruptions • Semiconductor export controls
                  expanded
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="pt-8">{children}</main>
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  )
}

