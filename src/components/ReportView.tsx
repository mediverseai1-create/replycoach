import type { Report } from "@/lib/score";

export function ReportView({ r }: { r: Report }) {
  return (
    <>
      <div className="flex items-end gap-3"><p className="display text-6xl text-[var(--primary)]">{r.score}</p><p className="pb-2 font-bold">{r.verdict}</p></div>
      <div className="mt-2 h-2 rounded-full bg-[var(--violet)]"><div className="h-2 rounded-full bg-[var(--primary)]" style={{ width: `${r.score}%` }} /></div>
      <p className="mt-3 text-sm">{r.words} words · grade {r.readingGrade} · about {r.readSeconds}s to read</p>
      <div className="mt-2 flex flex-wrap gap-2">{r.tones.map((t) => <span key={t} className="rounded bg-[var(--yellow)] px-2 text-xs font-bold">#{t}</span>)}</div>
      <ul className="mt-3 grid gap-2">{r.checks.map((c) => <li key={c.id} className={`rounded-lg p-2 text-sm ${c.ok ? "bg-[#f0fbd8]" : "bg-[var(--cream)]"}`}><b>{c.ok ? "✓" : "!"} {c.label}</b> <span className="float-right text-xs">{c.points}/{c.max}</span>{!c.ok && <p>{c.tip}</p>}</li>)}</ul>
    </>
  );
}
