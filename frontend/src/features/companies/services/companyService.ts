import { companiesMock } from '@/features/companies/mocks/companies'
import type { Empresa } from '@/features/companies/types/empresa'
import { delay } from '@/shared/utils/delay'

export async function getCompanies(): Promise<Empresa[]> {
  await delay()
  return companiesMock
}
