import type {
  EfficiencyLevel,
  KpiStatusLevel,
  PerformanceBand,
} from '@/shared/types/status'

export type KpiUnit =
  | 'percent'
  | 'currency'
  | 'days'
  | 'hours'
  | 'minutes'
  | 'ratio'
  | 'number'

export function formatKpiValue(value: number, unit: KpiUnit): string {
  switch (unit) {
    case 'percent':
      return `${value}%`
    case 'currency':
      return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(value)
    case 'days':
      return `${value} días`
    case 'hours':
      return `${value} h`
    case 'minutes':
      return `${value} min`
    case 'ratio':
      return value.toFixed(2)
    case 'number':
    default:
      return new Intl.NumberFormat('es-AR').format(value)
  }
}

export function formatEfficiencyPercent(efficiency: number): string {
  return `${efficiency}%`
}

export function formatAchievedTarget(
  achieved: number,
  target: number,
  unit: KpiUnit,
): string {
  return `${formatKpiValue(achieved, unit)} / ${formatKpiValue(target, unit)}`
}

export function weightedContribution(
  efficiency: number,
  weightPercent: number,
): number {
  return Number(((efficiency * weightPercent) / 100).toFixed(2))
}

export function sumWeightedContributions(contributions: number[]): number {
  const total = contributions.reduce((sum, value) => sum + value, 0)
  return Number(total.toFixed(2))
}

export function performanceBandFromPercent(value: number): PerformanceBand {
  if (value >= 80) return 'Alto'
  if (value >= 60) return 'Medio'
  return 'Bajo'
}

export function formatVariation(variation: number): string {
  const sign = variation > 0 ? '+' : ''
  return `${sign}${variation.toFixed(1)}%`
}

export function efficiencyLevelFromPercent(value: number): EfficiencyLevel {
  if (value >= 90) return 'excelente'
  if (value >= 80) return 'bueno'
  if (value >= 60) return 'regular'
  return 'critico'
}

export function statusLevelFromPercent(value: number): KpiStatusLevel {
  if (value >= 80) return 'success'
  if (value >= 60) return 'warning'
  return 'danger'
}

export function statusLevelToToneClass(level: KpiStatusLevel): string {
  switch (level) {
    case 'success':
      return 'bg-success'
    case 'warning':
      return 'bg-warning'
    case 'danger':
      return 'bg-danger'
  }
}

export function statusLevelToTextClass(level: KpiStatusLevel): string {
  switch (level) {
    case 'success':
      return 'text-success'
    case 'warning':
      return 'text-warning'
    case 'danger':
      return 'text-danger'
  }
}
