import {
  Package,
  ShoppingCart,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from 'recharts'
import type { EfficiencySegment } from '@/features/dashboard/types/efficiencyComposition'
import { cn } from '@/shared/lib/utils'

const SEGMENT_ICONS: Record<string, LucideIcon> = {
  sales: TrendingUp,
  purchases: ShoppingCart,
  inventory: Package,
}

type EfficiencySegmentRingProps = {
  segment: EfficiencySegment
  className?: string
}

export function EfficiencySegmentRing({
  segment,
  className,
}: EfficiencySegmentRingProps) {
  const Icon = SEGMENT_ICONS[segment.id] ?? TrendingUp
  const chartData = [
    { name: segment.id, value: segment.efficiency, fill: segment.color },
  ]

  return (
    <div className={cn('flex flex-col items-center gap-2 text-center', className)}>
      <div
        className="flex h-9 w-9 items-center justify-center rounded-full text-white"
        style={{ backgroundColor: segment.color }}
      >
        <Icon className="h-4 w-4" strokeWidth={1.75} />
      </div>

      <p className="max-w-[110px] text-xs font-semibold" style={{ color: segment.color }}>
        {segment.label}
      </p>

      <div className="relative h-24 w-24">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="70%"
            outerRadius="100%"
            barSize={9}
            data={chartData}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar
              background={{ fill: '#EDEDED' }}
              dataKey="value"
              cornerRadius={8}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold text-hubup-dark">
            {segment.efficiency}%
          </span>
        </div>
      </div>

      <div className="space-y-0.5">
        {segment.achievedTargetLabel ? (
          <p className="text-[11px] text-muted-foreground">
            {segment.achievedTargetLabel}
          </p>
        ) : null}
        <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
          Ponderación
        </p>
        <p className="text-xs font-semibold text-hubup-dark">{segment.weight}%</p>
        {segment.subtitle ? (
          <p className="max-w-[120px] text-[10px] leading-snug text-muted-foreground">
            {segment.subtitle}
          </p>
        ) : null}
      </div>
    </div>
  )
}
