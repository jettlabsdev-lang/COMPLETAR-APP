import { CompositeEfficiencyDonut } from '@/features/dashboard/components/CompositeEfficiencyDonut'
import { EfficiencySegmentRing } from '@/features/dashboard/components/EfficiencySegmentRing'
import type {
  EfficiencyCompositionSummary,
  EfficiencySegment,
} from '@/features/dashboard/types/efficiencyComposition'
import { Badge } from '@/shared/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card'
import { cn } from '@/shared/lib/utils'

type EfficiencyCompositionOverviewProps = {
  summary: EfficiencyCompositionSummary
  segments: EfficiencySegment[]
  title?: string
  description?: string
  className?: string
}

export function EfficiencyCompositionOverview({
  summary,
  segments,
  title = 'Eficiencia del proceso',
  description = 'El anillo general se completa con el aporte de color de cada KPI',
  className,
}: EfficiencyCompositionOverviewProps) {
  return (
    <section className={cn('space-y-3', className)}>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-hubup-dark">
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid items-center gap-8 xl:grid-cols-[280px_1fr]">
            <div className="flex flex-col items-center gap-4">
              <CompositeEfficiencyDonut
                segments={segments}
                summary={summary}
                centerLabel="Eficiencia proceso"
                helperText={`Cada color es el aporte de un KPI al ${summary.roundedTotal}% del proceso.`}
              />
              <Badge
                variant={
                  summary.statusLevel === 'success'
                    ? 'success'
                    : summary.statusLevel === 'warning'
                      ? 'warning'
                      : 'danger'
                }
                className="px-3 py-1 text-sm"
              >
                Desempeño · {summary.performanceBand} ({summary.roundedTotal}%)
              </Badge>
            </div>

            <div
              className={cn(
                'grid gap-4',
                segments.length <= 3
                  ? 'grid-cols-1 sm:grid-cols-3'
                  : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
              )}
            >
              {segments.map((segment) => (
                <EfficiencySegmentRing key={segment.id} segment={segment} />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
