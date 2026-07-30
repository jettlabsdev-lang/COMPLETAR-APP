import { useQuery } from '@tanstack/react-query'
import { ChevronDown } from 'lucide-react'
import { getCompanies } from '@/features/companies/services/companyService'
import { queryKeys } from '@/shared/lib/react-query/queryKeys'
import { cn } from '@/shared/lib/utils'
import { useWorkspaceStore } from '@/shared/stores/useWorkspaceStore'

type CompanySelectorProps = {
  className?: string
}

export function CompanySelector({ className }: CompanySelectorProps) {
  const companyId = useWorkspaceStore((state) => state.companyId)
  const setCompany = useWorkspaceStore((state) => state.setCompany)

  const { data: companies = [], isLoading } = useQuery({
    queryKey: queryKeys.companies.list(),
    queryFn: getCompanies,
  })

  return (
    <div className={cn('relative', className)}>
      <select
        aria-label="Selector de empresa"
        className="h-10 min-w-[180px] appearance-none rounded-xl border border-border bg-white py-2 pr-9 pl-3 text-sm font-medium text-hubup-dark outline-none transition hover:bg-hubup-bg focus:ring-2 focus:ring-hubup-red/20"
        value={companyId}
        disabled={isLoading}
        onChange={(event) => setCompany(event.target.value)}
      >
        {companies.map((company) => (
          <option key={company.id} value={company.id}>
            {company.name}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        strokeWidth={1.75}
      />
    </div>
  )
}
