export type KpiStatusLevel = 'success' | 'warning' | 'danger'

export type EfficiencyLevel = 'excelente' | 'bueno' | 'regular' | 'critico'

export type PerformanceBand = 'Alto' | 'Medio' | 'Bajo'

export const EFFICIENCY_LEVEL_LABELS: Record<EfficiencyLevel, string> = {
  excelente: 'Excelente',
  bueno: 'Bueno',
  regular: 'Regular',
  critico: 'Crítico',
}

export const PERFORMANCE_BAND_LABELS: Record<PerformanceBand, string> = {
  Alto: 'Alto',
  Medio: 'Medio',
  Bajo: 'Bajo',
}
