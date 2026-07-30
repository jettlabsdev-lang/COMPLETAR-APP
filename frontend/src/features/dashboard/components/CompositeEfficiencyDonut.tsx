import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type {
  EfficiencyCompositionSummary,
  EfficiencySegment,
} from '@/features/dashboard/types/efficiencyComposition'
import { cn } from '@/shared/lib/utils'

type CompositeEfficiencyDonutProps = {
  segments: EfficiencySegment[]
  summary: EfficiencyCompositionSummary
  className?: string
  centerLabel?: string
  helperText?: string
}

export function CompositeEfficiencyDonut({
  segments,
  summary,
  className,
  centerLabel = 'Eficiencia general',
  helperText,
}: CompositeEfficiencyDonutProps) {
  const remaining = Math.max(0, Number((100 - summary.exactTotal).toFixed(2)))

  const chartData = [
    ...segments.map((item) => ({
      name: item.label,
      value: item.contribution,
      color: item.color,
      isRemainder: false,
    })),
    {
      name: 'Pendiente',
      value: remaining,
      color: '#EDEDED',
      isRemainder: true,
    },
  ]

  const defaultHelper = `Resultado ponderado en base a ${summary.segmentCount} ${summary.entityLabel}. Cada color es el aporte de uno.`

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div className="relative h-56 w-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={72}
              outerRadius={100}
              paddingAngle={1}
              strokeWidth={0}
              startAngle={90}
              endAngle={-270}
            >
              {chartData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: '1px solid #E5E5E5',
                boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
              }}
              formatter={(value, name, item) => {
                const payload = item?.payload as
                  | { isRemainder?: boolean }
                  | undefined
                if (payload?.isRemainder) {
                  return [`${value}%`, 'Sin completar']
                }
                return [`${value}% de aporte`, String(name)]
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="text-4xl font-semibold tracking-tight text-hubup-dark">
            {summary.roundedTotal}%
          </span>
          <span className="mt-1 text-[11px] leading-tight font-medium tracking-wide text-muted-foreground uppercase">
            {centerLabel}
          </span>
        </div>
      </div>

      <p className="max-w-[240px] text-center text-xs text-muted-foreground">
        {helperText ?? defaultHelper}
      </p>
    </div>
  )
}
