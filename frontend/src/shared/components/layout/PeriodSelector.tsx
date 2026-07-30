import { PERIOD_LABELS, PERIOD_ORDER } from '@/shared/types/period'
import { cn } from '@/shared/lib/utils'
import { useWorkspaceStore } from '@/shared/stores/useWorkspaceStore'

type PeriodSelectorProps = {
  className?: string
}

export function PeriodSelector({ className }: PeriodSelectorProps) {
  const period = useWorkspaceStore((state) => state.period)
  const setPeriod = useWorkspaceStore((state) => state.setPeriod)

  return (
    <div
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-xl bg-hubup-bg p-1',
        className,
      )}
      role="group"
      aria-label="Selector de período"
    >
      {PERIOD_ORDER.map((item) => {
        const isActive = item === period
        return (
          <button
            key={item}
            type="button"
            onClick={() => setPeriod(item)}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-medium transition',
              isActive
                ? 'bg-white text-hubup-red shadow-sm'
                : 'text-hubup-muted hover:bg-white/70 hover:text-hubup-dark',
            )}
          >
            {PERIOD_LABELS[item]}
          </button>
        )
      })}
    </div>
  )
}
