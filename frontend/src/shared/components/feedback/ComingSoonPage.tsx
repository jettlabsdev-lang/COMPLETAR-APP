type ComingSoonPageProps = {
  title: string
  description?: string
}

export function ComingSoonPage({
  title,
  description = 'Esta sección estará disponible en próximos sprints.',
}: ComingSoonPageProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-2 rounded-2xl border border-border/60 bg-card p-8 shadow-[0_1px_3px_rgba(16,24,40,0.06)]">
      <h1 className="text-2xl font-semibold tracking-tight text-hubup-dark">
        {title}
      </h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
