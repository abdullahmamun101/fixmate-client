export default function Loading() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-background p-8 text-foreground">
      <div className="w-full max-w-md space-y-4">
        <div className="h-8 w-40 animate-pulse rounded-lg bg-muted" />
        <div className="h-4 w-full animate-pulse rounded-lg bg-muted" />
        <div className="h-40 animate-pulse rounded-2xl border border-border bg-card" />
      </div>
    </main>
  );
}
