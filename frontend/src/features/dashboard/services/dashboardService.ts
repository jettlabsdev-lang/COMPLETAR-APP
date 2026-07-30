import {
  coreIndicatorsMock,
  efficiencyTrendMock,
  summaryMetricsBaseMock,
} from '@/features/dashboard/mocks/dashboardSnapshot'
import type {
  CoreIndicator,
  DashboardSnapshot,
  SummaryMetric,
  WeightedEfficiencySummary,
} from '@/features/dashboard/types/dashboard'
import {
  formatEfficiencyPercent,
  performanceBandFromPercent,
  statusLevelFromPercent,
  sumWeightedContributions,
} from '@/features/kpis/utils/formatters'
import type { Period } from '@/shared/types/period'
import { delay } from '@/shared/utils/delay'

function buildWeightedSummary(
  indicators: CoreIndicator[],
): WeightedEfficiencySummary {
  const exactTotal = sumWeightedContributions(
    indicators.map((item) => item.contribution),
  )
  const roundedTotal = Math.round(exactTotal)
  const totalWeight = indicators.reduce((sum, item) => sum + item.weight, 0)

  return {
    exactTotal,
    roundedTotal,
    totalWeight,
    performanceBand: performanceBandFromPercent(roundedTotal),
    statusLevel: statusLevelFromPercent(roundedTotal),
  }
}

function buildSummaryMetrics(
  overallEfficiency: number,
  indicators: CoreIndicator[],
): SummaryMetric[] {
  const byId = Object.fromEntries(
    indicators.map((item) => [item.id, item]),
  ) as Record<string, CoreIndicator>

  return summaryMetricsBaseMock.map((metric) => {
    if (metric.id === 'efficiency') {
      return {
        ...metric,
        valueLabel: formatEfficiencyPercent(overallEfficiency),
        ringValue: overallEfficiency,
        statusLevel: statusLevelFromPercent(overallEfficiency),
      }
    }

    const indicator = byId[metric.id]
    return {
      ...metric,
      statusLevel: indicator?.statusLevel ?? 'warning',
      subtitle: indicator
        ? `Eficiencia ${indicator.efficiency}%`
        : metric.subtitle,
    }
  })
}

export async function getDashboardSnapshot(
  companyId: string,
  period: Period,
): Promise<DashboardSnapshot> {
  await delay()

  const coreIndicators = coreIndicatorsMock
  const weightedSummary = buildWeightedSummary(coreIndicators)
  const overallEfficiency = weightedSummary.roundedTotal

  return {
    companyId,
    period,
    overallEfficiency,
    overallVariation: 3.4,
    updatedAt: '2026-07-29T10:32:00.000Z',
    weightedSummary,
    summaryMetrics: buildSummaryMetrics(overallEfficiency, coreIndicators),
    coreIndicators,
    trend: efficiencyTrendMock,
  }
}
