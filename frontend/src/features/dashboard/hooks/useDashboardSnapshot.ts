import { useQuery } from '@tanstack/react-query'
import { getDashboardSnapshot } from '@/features/dashboard/services/dashboardService'
import { queryKeys } from '@/shared/lib/react-query/queryKeys'
import { useWorkspaceStore } from '@/shared/stores/useWorkspaceStore'

export function useDashboardSnapshot() {
  const companyId = useWorkspaceStore((state) => state.companyId)
  const period = useWorkspaceStore((state) => state.period)

  return useQuery({
    queryKey: queryKeys.dashboard.snapshot(companyId, period),
    queryFn: () => getDashboardSnapshot(companyId, period),
    enabled: Boolean(companyId),
  })
}
