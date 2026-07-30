import { Bell, Search } from 'lucide-react'
import { CompanySelector } from '@/features/companies/components/CompanySelector'
import { PeriodSelector } from '@/shared/components/layout/PeriodSelector'
import { Avatar, AvatarFallback } from '@/shared/components/ui/avatar'
import { Button } from '@/shared/components/ui/button'
import { PERIOD_LABELS, PERIOD_ORDER, type Period } from '@/shared/types/period'
import { useWorkspaceStore } from '@/shared/stores/useWorkspaceStore'

export function Topbar() {
  const period = useWorkspaceStore((state) => state.period)
  const setPeriod = useWorkspaceStore((state) => state.setPeriod)

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 lg:px-6">
        <CompanySelector className="shrink-0" />

        <div className="relative mx-auto hidden w-full max-w-xl md:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            strokeWidth={1.75}
          />
          <input
            type="search"
            placeholder="Buscar empresas, datos, indicadores..."
            className="h-10 w-full rounded-full border border-border bg-hubup-bg/80 pr-4 pl-10 text-sm text-hubup-dark outline-none transition placeholder:text-muted-foreground focus:border-hubup-red/40 focus:bg-white focus:ring-2 focus:ring-hubup-red/15"
          />
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-hubup-muted hover:bg-hubup-bg hover:text-hubup-dark"
            aria-label="Notificaciones"
          >
            <Bell className="h-5 w-5" strokeWidth={1.5} />
          </Button>
          <Avatar className="h-9 w-9 rounded-lg">
            <AvatarFallback className="rounded-lg bg-hubup-red text-xs font-semibold text-white">
              MG
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-border/70 px-4 py-2 lg:px-6">
        <PeriodSelector className="hidden md:inline-flex" />
        <select
          aria-label="Selector de período"
          className="h-8 rounded-lg border border-border bg-white px-2 text-xs text-hubup-dark outline-none md:hidden"
          value={period}
          onChange={(event) => setPeriod(event.target.value as Period)}
        >
          {PERIOD_ORDER.map((item) => (
            <option key={item} value={item}>
              {PERIOD_LABELS[item]}
            </option>
          ))}
        </select>
      </div>
    </header>
  )
}
