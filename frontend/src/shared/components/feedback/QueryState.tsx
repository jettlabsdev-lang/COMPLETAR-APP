import type { ReactNode } from 'react'
import { Button } from '@/shared/components/ui/button'
import { cn } from '@/shared/lib/utils'

type EmptyStateProps = {
  title: string
  description?: string
  className?: string
}

export function EmptyState({ title, description, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center shadow-sm',
        className,
      )}
    >
      <p className="text-sm font-medium text-hubup-dark">{title}</p>
      {description ? (
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
}

type ErrorStateProps = {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title = 'No se pudieron cargar los datos',
  description = 'Ocurrió un error al obtener la información. Intentalo de nuevo.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-sm',
        className,
      )}
    >
      <p className="text-sm font-medium text-hubup-dark">{title}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      {onRetry ? (
        <Button variant="outline" onClick={onRetry}>
          Reintentar
        </Button>
      ) : null}
    </div>
  )
}

type QueryStateProps = {
  isLoading: boolean
  isError: boolean
  isEmpty: boolean
  onRetry?: () => void
  loadingFallback: ReactNode
  emptyTitle?: string
  emptyDescription?: string
  children: ReactNode
}

export function QueryState({
  isLoading,
  isError,
  isEmpty,
  onRetry,
  loadingFallback,
  emptyTitle = 'No hay datos',
  emptyDescription,
  children,
}: QueryStateProps) {
  if (isLoading) return <>{loadingFallback}</>
  if (isError) return <ErrorState onRetry={onRetry} />
  if (isEmpty) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }
  return <>{children}</>
}
