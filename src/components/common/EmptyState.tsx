interface EmptyStateProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-6 text-6xl">📭</div>
      <h3 className="mb-2 text-xl font-semibold text-zinc-300 font-sans">{title}</h3>
      <p className="mb-6 max-w-md text-sm text-zinc-500 font-sans">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all active:scale-95 font-sans"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
