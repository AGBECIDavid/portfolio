export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-md border border-border px-2 py-0.5 text-xs text-muted">
      {children}
    </span>
  );
}
