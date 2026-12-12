import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "The reader-first playbook" };

const LESSONS = [
  ["Write for one person", "Picture a single reader and the day they are having. Cut anything that is only there for you."],
  ["Earn the open", "A subject is a label, not a pitch. One to four plain words."],
  ["Lead with them", "The first line should be about their world. Your introduction can wait."],
  ["One problem", "Choose the single problem you can speak to. A list of features asks the reader to do your sorting."],
  ["Short wins", "Aim for 25 to 90 words in short paragraphs."],
  ["Plain words", "If you would not say it across a table, do not send it."],
  ["One ask", "Make the reply a yes, a no or one sentence."],
  ["Follow up with something new", "Each follow-up should be useful on its own. Stop when asked."],
];

export default function Playbook() {
  return (
    <section className="sec"><div className="wrap !max-w-[70em]">
      <span className="tag-sm inline-block bg-[var(--green)]">EIGHT SHORT LESSONS</span>
      <h1 className="h-l my-[.5em]">The reader-first playbook</h1>
      <div className="grid2">{LESSONS.map(([t, d], i) => <div key={t} className="card border-2 border-black shadow-[6px_8px_0_#000]"><p className="font-extrabold text-[var(--primary)]">Lesson {i + 1}</p><h2 className="h-m my-[.4em]">{t}</h2><p className="body-l">{d}</p></div>)}</div>
      <Link href="/certification" className="btn btn-primary mt-[3em]">Take the certification</Link>
    </div></section>
  );
}
