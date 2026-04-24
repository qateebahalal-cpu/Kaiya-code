export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="h-10 w-10 animate-spin rounded-full border-3 border-zinc-700 border-t-amber-500" />
      <p className="mt-4 text-sm text-zinc-500 font-sans">جاري التحميل...</p>
    </div>
  )
}
