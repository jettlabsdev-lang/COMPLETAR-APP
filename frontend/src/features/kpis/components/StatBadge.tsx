import type { KpiStatusLevel } from '@/shared/types/status'
import { Badge } from '@/shared/components/ui/badge'
import { statusLevelToToneClass } from '@/features/kpis/utils/formatters'
import { cn } from '@/shared/lib/utils'

type StatBadgeProps = {
  level: KpiStatusLevel
  label?: string
  className?: string
}

const LEVEL_LABELS: Record<KpiStatusLevel, string> = {
  success: 'En meta',
  warning: 'Atención',
  danger: 'Crítico',
}

export function StatBadge({ level, label, className }: StatBadgeProps) {
  return (
    <Badge variant={level} className={cn('gap-1.5', className)}>
      <span
        className={cn('h-1.5 w-1.5 rounded-full', statusLevelToToneClass(level))}
      />
      {label ?? LEVEL_LABELS[level]}
    </Badge>
  )
}
