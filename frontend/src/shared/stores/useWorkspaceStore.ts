import { create } from 'zustand'
import { companiesMock } from '@/features/companies/mocks/companies'
import type { Period } from '@/shared/types/period'

type WorkspaceState = {
  companyId: string
  period: Period
  setCompany: (companyId: string) => void
  setPeriod: (period: Period) => void
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  companyId: companiesMock[0]?.id ?? '',
  period: 'month',
  setCompany: (companyId) => set({ companyId }),
  setPeriod: (period) => set({ period }),
}))
