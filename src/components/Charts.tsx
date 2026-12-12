export function ScoreChart({ points }: { points: { label: string; value: number }[] }) {
  if (!points.length) return <p className="text-sm text-gray-500">No data yet. Save a few emails and your trend appears here.</p>;
  return (
    <figure>
      <div className="flex h-44 items-end gap-2" role="img" aria-label={points.map((p) => `${p.label}: ${p.value}`).join(", ")}>
        {points.map((p, i) => <div key={i} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center"><span className="text-xs font-bold">{p.value}</span><div className="rounded-t-md bg-[var(--primary)]" style={{ height: `${p.value * 0.85}%` }} /></div>)}
      </div>
      <div className="mt-1 flex gap-2 text-[10px] text-gray-500">{points.map((p, i) => <span key={i} className="min-w-0 flex-1 truncate text-center">{p.label}</span>)}</div>
    </figure>
  );
}
export const Stat = ({ label, value, note }: { label: string; value: string | number; note?: string }) => (
  <div className="panel"><p className="text-sm text-gray-500">{label}</p><p className="display mt-1 text-3xl">{value}</p>{note && <p className="text-xs text-gray-500">{note}</p>}</div>
);
