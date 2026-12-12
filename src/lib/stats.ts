import type { Report } from "./score";
type Row = { score: number; outcome: string; created_at: string; report: Report };

export function summarise(rows: Row[]) {
  const avg = rows.length ? Math.round(rows.reduce((a, r) => a + r.score, 0) / rows.length) : 0;
  const sent = rows.filter((r) => r.outcome !== "draft").length;
  const replied = rows.filter((r) => r.outcome === "replied").length;
  const missed = new Map<string, number>();
  rows.forEach((r) => r.report?.checks?.filter((c) => !c.ok).forEach((c) => missed.set(c.label, (missed.get(c.label) ?? 0) + 1)));
  const weeks = new Map<string, number[]>();
  [...rows].sort((a, b) => a.created_at.localeCompare(b.created_at)).forEach((r) => {
    const d = new Date(r.created_at); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    const key = d.toISOString().slice(5, 10);
    weeks.set(key, [...(weeks.get(key) ?? []), r.score]);
  });
  return {
    total: rows.length, avg, sent, replied,
    replyRate: sent ? Math.round((replied / sent) * 100) : null,
    missed: [...missed].sort((a, b) => b[1] - a[1]),
    trend: [...weeks].slice(-10).map(([label, v]) => ({ label, value: Math.round(v.reduce((a, b) => a + b, 0) / v.length) })),
  };
}
