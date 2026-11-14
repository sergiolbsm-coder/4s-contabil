// Mostrado enquanto a página carrega (inclusive quando o servidor está "acordando")
export default function Carregando() {
  return (
    <div role="status" aria-live="polite" className="space-y-4">
      <div className="h-7 w-48 animate-pulse rounded bg-slate-200" />
      <div className="h-4 w-72 max-w-full animate-pulse rounded bg-slate-100" />
      <div className="grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-xl bg-slate-100" />)}
      </div>
      <div className="h-56 animate-pulse rounded-xl bg-slate-100" />
      <span className="sr-only">Carregando…</span>
    </div>
  );
}
