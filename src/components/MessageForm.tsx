"use client";
import { useActionState } from "react";
import { sendMessage, type FormState } from "@/app/actions";

export default function MessageForm({ kind, button, withName, withMessage, inline }: { kind: string; button: string; withName?: boolean; withMessage?: boolean; inline?: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendMessage, {});
  if (state.ok) return <p role="status" className="rounded-xl bg-[var(--green)] p-4 font-bold text-black">{state.message}</p>;
  return (
    <form action={action} className={inline ? "flex flex-wrap gap-3" : "grid gap-3"}>
      <input type="hidden" name="kind" value={kind}/>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
      {withName && <input name="name" className="field" placeholder="Your name" aria-label="Your name" required/>}
      <input name="email" type="email" className={`field ${inline ? "!w-[18em] max-w-full" : ""}`} placeholder="Work email" aria-label="Email" required/>
      {withMessage && <textarea name="message" className="field" rows={5} placeholder="How can we help?" aria-label="Message"/>}
      <button className="btn btn-green" disabled={pending}>{pending ? "Sending…" : button}</button>
      {state.message && <p role="alert" className="w-full font-bold">{state.message}</p>}
    </form>
  );
}
