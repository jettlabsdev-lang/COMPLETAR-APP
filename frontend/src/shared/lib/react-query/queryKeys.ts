import type { Period } from '@/shared/types/period'

export const queryKeys = {
  dashboard: {
    all: ['dashboard'] as const,
    snapshot: (companyId: string, period: Period) =>
      [...queryKeys.dashboard.all, 'snapshot', companyId, period] as const,
  },
  companies: {
    all: ['companies'] as const,
    list: () => [...queryKeys.companies.all, 'list'] as const,
  },
}
