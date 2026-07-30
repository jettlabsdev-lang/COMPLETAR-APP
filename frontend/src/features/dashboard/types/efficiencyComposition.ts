import type { KpiStatusLevel, PerformanceBand } from '@/shared/types/status'

export type EfficiencySegment = {
  id: string
  label: string
  efficiency: number
  weight: number
  contribution: number
  color: string
  statusLevel: KpiStatusLevel
  performanceBand: PerformanceBand
  subtitle?: string
  achievedTargetLabel?: string
}

export type EfficiencyCompositionSummary = {
  exactTotal: number
  roundedTotal: number
  totalWeight: number
  performanceBand: PerformanceBand
  statusLevel: KpiStatusLevel
  segmentCount: number
  entityLabel: string
}
