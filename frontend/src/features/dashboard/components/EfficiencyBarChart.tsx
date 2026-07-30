import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { TrendPoint } from '@/features/dashboard/types/dashboard'
import { statusLevelFromPercent } from '@/features/kpis/utils/formatters'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { cn } from '@/shared/lib/utils'

const STATUS_FILL: Record<'success' | 'warning' | 'danger', string> = {
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
}

type EfficiencyBarChartProps = {
  data: TrendPoint[]
  isLoading?: boolean
  className?: string
  title?: string
  description?: string
}

export function EfficiencyBarChart({
  data,
  isLoading = false,
  className,
  title = 'Evolución de eficiencia',
  description = 'Comparativa por período del nivel general de eficiencia',
}: EfficiencyBarChartProps) {
  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle className="text-base font-semibold text-hubup-dark">
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-64 w-full rounded-lg" />
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E5E5E5"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#757575', fontSize: 12 }}
                />
                <YAxis
                  domain={[0, 100]}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#757575', fontSize: 12 }}
                  width={36}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(33, 33, 33, 0.04)' }}
                  contentStyle={{
                    borderRadius: 8,
                    border: '1px solid #E5E5E5',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  }}
                  formatter={(value) => [`${value}%`, 'Eficiencia']}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {data.map((entry) => (
                    <Cell
                      key={entry.label}
                      fill={STATUS_FILL[statusLevelFromPercent(entry.value)]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
