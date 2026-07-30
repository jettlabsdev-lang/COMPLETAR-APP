import {
  LayoutDashboard,
  Settings,
  type LucideIcon,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { HubupLogo } from '@/shared/components/brand/HubupLogo'
import { Avatar, AvatarFallback } from '@/shared/components/ui/avatar'
import { cn } from '@/shared/lib/utils'

type NavItem = {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/configuracion', label: 'Configuración', icon: Settings },
]

export function Sidebar() {
  return (
    <aside className="flex w-[72px] flex-col border-r border-border bg-white lg:w-60">
      <div className="flex h-16 items-center justify-center px-4 lg:justify-start lg:px-5">
        <HubupLogo variant="brand" className="hidden lg:block" />
        <span className="text-sm font-semibold text-hubup-red lg:hidden">up</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-2 pb-4 lg:px-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-hubup-muted transition hover:bg-hubup-bg hover:text-hubup-dark',
                isActive &&
                  'bg-hubup-red text-white shadow-sm hover:bg-hubup-red hover:text-white',
              )
            }
          >
            <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} />
            <span className="hidden truncate lg:inline">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-border px-3 py-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 rounded-full bg-hubup-red">
            <AvatarFallback className="rounded-full bg-hubup-red text-xs font-semibold text-white">
              MG
            </AvatarFallback>
          </Avatar>
          <div className="hidden min-w-0 lg:block">
            <p className="truncate text-sm font-medium text-hubup-dark">
              Martin Garcia
            </p>
            <p className="truncate text-xs text-muted-foreground">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
