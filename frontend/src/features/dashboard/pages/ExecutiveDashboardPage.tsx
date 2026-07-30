import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { useQuery } from '@tanstack/react-query'
import { getCompanies } from '@/features/companies/services/companyService'
import { CoreIndicatorsOverview } from '@/features/dashboard/components/CoreIndicatorsOverview'
import { EfficiencyBarChart } from '@/features/dashboard/components/EfficiencyBarChart'
import { SummaryMetricCard } from '@/features/dashboard/components/SummaryMetricCard'
import { useDashboardSnapshot } from '@/features/dashboard/hooks/useDashboardSnapshot'
import { QueryState } from '@/shared/components/feedback/QueryState'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { queryKeys } from '@/shared/lib/react-query/queryKeys'
import { useWorkspaceStore } from '@/shared/stores/useWorkspaceStore'

function DashboardLoadingFallback() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-72" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <SummaryMetricCard key={index} isLoading />
        ))}
      </div>
      <Skeleton className="h-80 w-full rounded-2xl" />
    </div>
  )
}

export function ExecutiveDashboardPage() {
  const companyId = useWorkspaceStore((state) => state.companyId)
  const { data, isLoading, isError, refetch, isFetching } =
    useDashboardSnapshot()

  const { data: companies = [] } = useQuery({
    queryKey: queryKeys.companies.list(),
    queryFn: getCompanies,
  })

  const companyName =
    companies.find((company) => company.id === companyId)?.name ?? 'Empresa'

  const updatedAtLabel = data?.updatedAt
    ? format(new Date(data.updatedAt), "HH:mm · d MMM yyyy", { locale: es })
    : null

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-6">
      <QueryState
        isLoading={isLoading}
        isError={isError}
        isEmpty={!isLoading && !isError && !data}
        onRetry={() => void refetch()}
        loadingFallback={<DashboardLoadingFallback />}
        emptyTitle="No hay datos de dashboard"
        emptyDescription="Seleccioná otra empresa o período para ver indicadores."
      >
        {data ? (
          <>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-hubup-dark md:text-[28px]">
                  {companyName}
                </h1>
                <p className="text-sm text-muted-foreground">
                  Panel principal de eficiencia a partir de los datos cargados.
                </p>
              </div>
              {updatedAtLabel ? (
                <p className="text-xs text-muted-foreground">
                  Última actualización {updatedAtLabel}
                  {isFetching ? ' · actualizando…' : null}
                </p>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {data.summaryMetrics.map((metric) => (
                <SummaryMetricCard key={metric.id} metric={metric} />
              ))}
            </div>

            <CoreIndicatorsOverview
              summary={data.weightedSummary}
              indicators={data.coreIndicators}
            />

            <EfficiencyBarChart
              data={data.trend}
              title="Evolución de eficiencia"
              description="Primer set de indicadores · últimos 6 meses"
            />
          </>
        ) : null}
      </QueryState>
    </div>
  )
}
