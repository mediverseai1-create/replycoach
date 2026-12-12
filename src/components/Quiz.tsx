"use client";
import { useState } from "react";
import Certificate from "./Certificate";

const QS: [string, string[], number][] = [
  ["Which subject line is strongest?", ["AMAZING OPPORTUNITY!!!", "onboarding plan", "I would love to tell you about our platform today"], 1],
  ["How long should a cold email usually be?", ["25 to 90 words", "300 words or more", "As long as the product needs"], 0],
  ["What should the first line be about?", ["Your company history", "Your awards", "The reader"], 2],
  ["How many asks belong in one email?", ["One", "Three", "As many as possible"], 0],
  ["You found no personal detail. What now?", ["Invent one", "Write honestly about their role's common problem", "Send the longest template"], 1],
];

export default function Quiz() {
  const [a, set] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const right = QS.filter((q, i) => a[i] === q[2]).length;
  return (
    <>
      <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="grid gap-[1.4em]">
        {QS.map(([q, opts], i) => (
          <fieldset key={q} className="rounded-[1em] bg-white p-[1.6em]">
            <legend className="sr-only">{q}</legend><p className="body-l font-extrabold">{i + 1}. {q}</p>
            {opts.map((o, n) => <label key={o} className="mt-2 flex gap-2"><input type="radio" name={`q${i}`} required checked={a[i] === n} onChange={() => { const next = [...a]; next[i] = n; set(next); setDone(false); }} />{o}</label>)}
          </fieldset>
        ))}
        <button className="btn btn-primary">Check my answers</button>
      </form>
      {done && <div className="mt-[2em]" role="status">{right >= 4 ? <><p className="h-m mb-[1em]">Passed: {right} of 5</p><Certificate title="Certified Reader-First Writer" /></> : <p className="h-m">{right} of 5. You need 4. Review the playbook and try again.</p>}</div>}
    </>
  );
}
