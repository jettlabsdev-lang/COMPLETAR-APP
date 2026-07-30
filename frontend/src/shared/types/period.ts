export type Period =
  | 'week'
  | 'month'
  | 'quarter'
  | 'fourMonth'
  | 'semester'

export const PERIOD_LABELS: Record<Period, string> = {
  week: 'Semana',
  month: 'Mes',
  quarter: 'Trimestre',
  fourMonth: 'Cuatrimestre',
  semester: 'Semestre',
}

export const PERIOD_ORDER: Period[] = [
  'week',
  'month',
  'quarter',
  'fourMonth',
  'semester',
]
