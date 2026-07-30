import { TrendingDown, TrendingUp } from 'lucide-react'
import type { SummaryMetric } from '@/features/dashboard/types/dashboard'
import { MiniEfficiencyRing } from '@/features/dashboard/components/MiniEfficiencyRing'
import { StatBadge } from '@/features/kpis/components/StatBadge'
import { Card, CardContent } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { cn } from '@/shared/lib/utils'

type SummaryMetricCardProps = {
  metric?: SummaryMetric
  isLoading?: boolean
  className?: string
}

export function SummaryMetricCard({
  metric,
  isLoading = false,
  className,
}: SummaryMetricCardProps) {
  if (isLoading || !metric) {
    return (
      <Card className={cn(className)}>
        <CardContent className="space-y-3 p-5">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-4 w-32" />
        </CardContent>
      </Card>
    )
  }

  const isPositive = metric.variation >= 0

  return (
    <Card className={cn(className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-hubup-muted">{metric.label}</p>
              <StatBadge level={metric.statusLevel} />
            </div>
            <p className="text-3xl font-semibold tracking-tight text-hubup-dark">
              {metric.valueLabel}
            </p>
            <p className="text-xs text-muted-foreground">{metric.subtitle}</p>
            <div
              className={cn(
                'flex items-center gap-1 text-xs font-medium',
                isPositive ? 'text-success' : 'text-danger',
              )}
            >
              {isPositive ? (
                <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} />
              ) : (
                <TrendingDown className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
              <span>{metric.variationLabel}</span>
            </div>
          </div>

          {metric.showRing && metric.ringValue !== undefined ? (
            <MiniEfficiencyRing value={metric.ringValue} />
          ) : null}
        </div>
      </CardContent>
    </Card>
  )
}
