import { cn } from '@/shared/lib/utils'

type HubupLogoProps = {
  variant?: 'default' | 'brand' | 'onDark' | 'onRed'
  className?: string
}

export function HubupLogo({ variant = 'brand', className }: HubupLogoProps) {
  if (variant === 'brand' || variant === 'default') {
    return (
      <div
        className={cn(
          'text-xl font-semibold tracking-tight text-hubup-red',
          className,
        )}
      >
        hubup
      </div>
    )
  }

  const hubColor = 'text-white'

  return (
    <div
      className={cn(
        'flex items-center gap-0.5 text-lg font-semibold tracking-tight',
        className,
      )}
    >
      <span className={hubColor}>hub</span>
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-hubup-red text-sm font-semibold text-white">
        up
      </span>
    </div>
  )
}
