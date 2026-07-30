import type {
  CoreIndicator,
  WeightedEfficiencySummary,
} from '@/features/dashboard/types/dashboard'
import type {
  EfficiencyCompositionSummary,
  EfficiencySegment,
} from '@/features/dashboard/types/efficiencyComposition'
import { EfficiencyCompositionOverview } from '@/features/dashboard/components/EfficiencyCompositionOverview'

type CoreIndicatorsOverviewProps = {
  summary: WeightedEfficiencySummary
  indicators: CoreIndicator[]
}

function toSegments(indicators: CoreIndicator[]): EfficiencySegment[] {
  return indicators.map((item) => ({
    id: item.id,
    label: item.label,
    efficiency: item.efficiency,
    weight: item.weight,
    contribution: item.contribution,
    color: item.color,
    statusLevel: item.statusLevel,
    performanceBand: item.performanceBand,
    subtitle: item.sourceLabel,
    achievedTargetLabel: item.achievedTargetLabel,
  }))
}

function toCompositionSummary(
  summary: WeightedEfficiencySummary,
  segmentCount: number,
): EfficiencyCompositionSummary {
  return {
    exactTotal: summary.exactTotal,
    roundedTotal: summary.roundedTotal,
    totalWeight: summary.totalWeight,
    performanceBand: summary.performanceBand,
    statusLevel: summary.statusLevel,
    segmentCount,
    entityLabel: 'indicadores (ventas, compras, inventario)',
  }
}

export function CoreIndicatorsOverview({
  summary,
  indicators,
}: CoreIndicatorsOverviewProps) {
  return (
    <EfficiencyCompositionOverview
      summary={toCompositionSummary(summary, indicators.length)}
      segments={toSegments(indicators)}
      title="Indicadores clave de eficiencia"
      description="Calculados automáticamente a partir de los datos cargados de ventas, compras e inventario"
    />
  )
}
