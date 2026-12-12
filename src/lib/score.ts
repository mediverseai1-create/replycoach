// Deterministic email scoring. The number never comes from the AI model.
export type Check = { id: string; label: string; ok: boolean; points: number; max: number; tip: string };
export type Report = {
  score: number; words: number; readingGrade: number; readSeconds: number;
  checks: Check[]; tones: string[]; spam: string[]; verdict: string;
};

const SPAM = ["free","guarantee","guaranteed","act now","limited time","risk-free","click here","buy now","winner","cash","urgent","100%","no obligation","cheap","discount"];
const FILLER = ["just checking in","touching base","circling back","hope this finds you well","hope you are well","i wanted to reach out","synergy","leverage","revolutionary","game-changing","best-in-class","cutting-edge"];
const HEDGE = ["maybe","possibly","i think","i guess","sort of","kind of","sorry to bother"];
const has = (t: string, p: string) => new RegExp(`(^|[^a-z])${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^a-z])`, "i").test(t);
const count = (t: string, re: RegExp) => (t.match(re) || []).length;

function syllables(w: string) {
  const s = w.toLowerCase().replace(/[^a-z]/g, "").replace(/e$/, "");
  return Math.max(1, count(s, /[aeiouy]+/g));
}

export function scoreEmail(subject: string, body: string): Report {
  const text = body.trim();
  const words = text ? text.split(/\s+/) : [];
  const n = words.length;
  const sentences = text.split(/[.!?]+(\s|$)|\n{2,}/).filter((s) => s && s.trim().length > 1);
  const ns = Math.max(1, sentences.length);
  const grade = n ? Math.max(0, Math.round(0.39 * (n / ns) + 11.8 * (words.reduce((a, w) => a + syllables(w), 0) / n) - 15.59)) : 0;
  const sw = subject.trim() ? subject.trim().split(/\s+/).length : 0;
  const you = count(text, /\b(you|your|you're|yours)\b/gi);
  const me = count(text, /\b(i|we|our|my|i'm|we're|us)\b/gi);
  const questions = count(text, /\?/g);
  const asks = questions + count(text, /\b(let me know|reply with|book a|schedule a|grab time)\b/gi);
  const longest = Math.max(0, ...text.split(/\n\s*\n/).map((p) => p.trim().split(/\s+/).length));
  const spam = SPAM.filter((p) => has(`${subject} ${text}`, p));
  const filler = FILLER.filter((p) => has(text, p));

  const checks: Check[] = [];
  const add = (id: string, label: string, max: number, ratio: number, tip: string) =>
    checks.push({ id, label, max, points: Math.round(max * ratio), ok: ratio >= 0.99, tip });

  add("length", "Length", 20, !n ? 0 : n >= 25 && n <= 90 ? 1 : n < 25 ? n / 25 : Math.max(0, 1 - (n - 90) / 120),
    n < 25 ? "Too thin. Give the reader a reason to care (aim for 25 to 90 words)." : n > 90 ? `Cut ${n - 90} words. Aim for 90 or fewer.` : "Good length.");
  add("subject", "Subject line", 10, sw >= 1 && sw <= 4 && !/[!?]|[A-Z]{4,}/.test(subject) ? 1 : sw >= 5 && sw <= 7 ? 0.5 : 0,
    sw === 0 ? "Add a subject of 1 to 4 plain words." : "Keep it to 1 to 4 plain words, no shouting or punctuation.");
  add("readability", "Reading level", 15, !n ? 0 : grade <= 6 ? 1 : Math.max(0, 1 - (grade - 6) / 8),
    `Grade ${grade}. Shorter words and sentences (grade 6 or lower) read faster.`);
  add("focus", "Reader focus", 15, !n ? 0 : you === 0 ? 0 : you >= me ? 1 : you / me,
    `"You" appears ${you} times and "I/we" ${me} times. Talk about the reader more than yourself.`);
  add("cta", "One clear ask", 15, asks === 1 ? 1 : asks === 2 ? 0.5 : asks > 2 ? 0.2 : 0,
    asks === 0 ? "End with one easy question." : "Keep a single ask so the reply is obvious.");
  add("mobile", "Mobile layout", 10, !n ? 0 : longest <= 40 ? 1 : longest <= 60 ? 0.5 : 0,
    "Break text into short paragraphs of 40 words or fewer.");
  add("spam", "Deliverability", 8, !n ? 0 : Math.max(0, 1 - spam.length / 2),
    spam.length ? `Remove trigger words: ${spam.join(", ")}.` : "No trigger words found.");
  add("filler", "Plain language", 7, !n ? 0 : Math.max(0, 1 - filler.length / 2),
    filler.length ? `Drop stock phrases: ${filler.join(", ")}.` : "No stock phrases found.");

  const score = n ? checks.reduce((a, c) => a + c.points, 0) : 0;
  const tones: string[] = [];
  if (/\b(thanks|thank you|appreciate|glad|great)\b/i.test(text)) tones.push("Friendly");
  if (HEDGE.some((p) => has(text, p))) tones.push("Hesitant");
  if (/!{1,}|\b(amazing|excited|thrilled)\b/i.test(text)) tones.push("Excited");
  if (questions) tones.push("Curious");
  if (/\b(must|need to|asap|immediately|deadline)\b/i.test(text)) tones.push("Urgent");
  if (!tones.length && n) tones.push("Neutral");

  return {
    score, words: n, readingGrade: grade, readSeconds: Math.ceil(n / 4), checks, tones, spam,
    verdict: !n ? "Start writing to see your score." : score >= 90 ? "Ready to send." : score >= 70 ? "Good shape. A few fixes left." : score >= 50 ? "Getting there." : "Needs work before sending.",
  };
}
