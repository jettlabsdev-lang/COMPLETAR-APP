import type { Period } from '@/shared/types/period'
import type { KpiStatusLevel, PerformanceBand } from '@/shared/types/status'

export type CoreIndicatorId = 'sales' | 'purchases' | 'inventory'

export type CoreIndicator = {
  id: CoreIndicatorId
  label: string
  efficiency: number
  achieved: number
  target: number
  unitLabel: string
  achievedTargetLabel: string
  weight: number
  contribution: number
  variation: number
  variationLabel: string
  statusLevel: KpiStatusLevel
  performanceBand: PerformanceBand
  color: string
  sourceLabel: string
}

export type SummaryMetric = {
  id: string
  label: string
  valueLabel: string
  subtitle: string
  variation: number
  variationLabel: string
  statusLevel: KpiStatusLevel
  showRing?: boolean
  ringValue?: number
}

export type TrendPoint = {
  label: string
  value: number
}

export type WeightedEfficiencySummary = {
  exactTotal: number
  roundedTotal: number
  totalWeight: number
  performanceBand: PerformanceBand
  statusLevel: KpiStatusLevel
}

export type DashboardSnapshot = {
  companyId: string
  period: Period
  overallEfficiency: number
  overallVariation: number
  updatedAt: string
  weightedSummary: WeightedEfficiencySummary
  summaryMetrics: SummaryMetric[]
  coreIndicators: CoreIndicator[]
  trend: TrendPoint[]
}
