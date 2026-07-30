import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from 'recharts'
import { statusLevelFromPercent } from '@/features/kpis/utils/formatters'
import { cn } from '@/shared/lib/utils'

type MiniEfficiencyRingProps = {
  value: number
  className?: string
}

export function MiniEfficiencyRing({
  value,
  className,
}: MiniEfficiencyRingProps) {
  const statusLevel = statusLevelFromPercent(value)
  const fillByLevel = {
    success: '#22c55e',
    warning: '#f59e0b',
    danger: '#ef4444',
  } as const

  const chartData = [
    { name: 'efficiency', value, fill: fillByLevel[statusLevel] },
  ]

  return (
    <div className={cn('relative h-16 w-16 shrink-0', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="68%"
          outerRadius="100%"
          barSize={8}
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
    </div>
  )
}
