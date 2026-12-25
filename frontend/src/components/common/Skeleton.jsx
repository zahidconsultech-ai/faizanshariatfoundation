export function CardSkeleton({ count = 3, className = 'h-36' }) {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className={`animate-pulse rounded-2xl border border-borderline bg-white/80 ${className}`}
        />
      ))}
    </>
  );
}

export function PageLoader() {
  return (
    <div className="flex min-h-[45vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-borderline border-t-primary" />
        <span className="text-sm text-muted">لوڈ ہو رہا ہے...</span>
      </div>
    </div>
  );
}
