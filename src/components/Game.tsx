"use client";
import Link from "next/link";
import { useState } from "react";
import { saveGameScore } from "@/app/actions";

// First line of each pair is the stronger one.
const ROUNDS: [string, string][] = [
  ["Saw you are hiring four reps. Would a short onboarding example help?", "I wanted to reach out about our revolutionary platform, which leverages synergy."],
  ["your Q3 hiring", "URGENT!!! Don't miss this LIMITED TIME offer"],
  ["Worth a 15 minute look on Thursday?", "Let me know when you are free, or reply with a time, or visit our site, or forward this on."],
  ["Your team shipped the new mobile app last week. How are support tickets holding up?", "Hope this finds you well! Just checking in to touch base."],
  ["Two ideas for cutting your no-shows. Want them?", "I think maybe we could possibly help you, sorry to bother you."],
  ["You mentioned renewals are due in May. Should we plan for April?", "We are the best-in-class leader. We do A, B, C, D, E and F. We were founded in..."],
];

export default function Game({ top }: { top: { name: string; score: number }[] }) {
  const [step, setStep] = useState(-1);
  const [score, setScore] = useState(0);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState("");
  const done = step >= ROUNDS.length;
  const pick = (good: boolean) => { if (good) setScore((s) => s + 100); setStep((s) => s + 1); };
  return (
    <section className="sec bg-[#1b0a3d] text-white">
      <div className="wrap grid2 items-start">
        <div>
          <span className="tag-sm inline-block bg-[var(--green)] text-black">PLAY THE GAME</span>
          <h2 className="h-l mt-[.6em]">Which one gets the reply?</h2>
          <div className="mt-[2em] rounded-[1.2em] bg-white p-[2em] text-black" aria-live="polite">
            {step < 0 && (
              <>
                <p className="lead">Six quick rounds. Pick the stronger line.</p>
                <button type="button" className="btn btn-primary mt-[1.4em]" onClick={() => { setStep(0); setScore(0); setSaved(""); }}>Play now</button>
              </>
            )}
            {step >= 0 && !done && (
              <>
                <p className="font-extrabold">Round {step + 1} of {ROUNDS.length} · {score} pts</p>
                <div className="mt-[1em] grid gap-[1em]">
                  {(step % 2 ? [1, 0] : [0, 1]).map((k) => <button type="button" key={k} className="rounded-[1em] border-2 border-black p-[1.2em] text-left hover:bg-[var(--green)]" onClick={() => pick(k === 0)}>{ROUNDS[step][k]}</button>)}
                </div>
              </>
            )}
            {done && (
              <>
                <p className="display text-[4em]">{score} pts</p>
                <p className="lead">{score >= 500 ? "You are a real email wizard." : "Not a wizard yet. The coach can help."}</p>
                {saved ? <p className="mt-2 font-bold">{saved}</p> : (
                  <form className="row mt-[1em]" onSubmit={async (e) => { e.preventDefault(); setSaved((await saveGameScore(name, score)) ? "Saved to the leaderboard." : "Could not save your score."); }}>
                    <input className="field !w-[14em]" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nickname" aria-label="Nickname" maxLength={40} required />
                    <button className="btn btn-green">Save score</button>
                  </form>
                )}
                <div className="row mt-[1.4em]"><button type="button" className="btn btn-light" onClick={() => setStep(-1)}>Play again</button><Link href="/signup" className="btn btn-primary">Try the coach free</Link></div>
              </>
            )}
          </div>
        </div>
        <div className="rounded-[1.2em] bg-white/10 p-[2em]">
          <h3 className="h-m">Leaderboard</h3>
          {top.length
            ? <ol className="mt-[1.4em]">{top.map((t, i) => <li key={i} className="flex justify-between border-b border-white/20 py-[.8em]"><span>{i + 1}. {t.name}</span><b>{t.score} pts</b></li>)}</ol>
            : <p className="body-l mt-[1em]">No scores yet. Be the first.</p>}
        </div>
      </div>
    </section>
  );
}
