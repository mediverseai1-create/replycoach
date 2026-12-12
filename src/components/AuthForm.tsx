"use client";
import Link from "next/link";
import { useActionState } from "react";
import { requestReset, signIn, signUp, updatePassword, type AuthState } from "@/app/auth/actions";
import { Logo } from "./Art";

const MODES = {
  login: { action: signIn, title: "Welcome back", button: "Sign in" },
  signup: { action: signUp, title: "Start free", button: "Create account" },
  forgot: { action: requestReset, title: "Reset your password", button: "Email me a link" },
  reset: { action: updatePassword, title: "Choose a new password", button: "Save password" },
};

export default function AuthForm({ mode, next }: { mode: keyof typeof MODES; next?: string }) {
  const m = MODES[mode];
  const [state, action, pending] = useActionState<AuthState, FormData>(m.action, {});
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--primary)] p-5">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-[8px_10px_0_#000]">
        <Link href="/" className="text-[var(--primary)]"><Logo /></Link>
        <h1 className="mt-6 text-3xl">{m.title}</h1>
        <form action={action} className="mt-5 grid gap-3">
          {next && <input type="hidden" name="next" value={next} />}
          {mode === "signup" && <label>Name<input name="name" className="field mt-1" autoComplete="name" required /></label>}
          {mode !== "reset" && <label>Email<input name="email" type="email" className="field mt-1" autoComplete="email" required /></label>}
          {mode !== "forgot" && <label>Password<input name="password" type="password" className="field mt-1" minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} required /></label>}
          <button className="btn btn-primary mt-2" disabled={pending}>{pending ? "Please wait…" : m.button}</button>
          {state.error && <p role="alert" className="font-semibold text-red-700">{state.error}</p>}
          {state.message && <p role="status" className="rounded-lg bg-[var(--green)] p-3 font-semibold">{state.message}</p>}
        </form>
        <p className="mt-5 flex flex-wrap gap-4 text-sm underline">
          {mode === "login" && <><Link href="/signup">Create an account</Link><Link href="/forgot-password">Forgot password?</Link></>}
          {mode === "signup" && <><Link href="/login">I already have an account</Link><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link></>}
          {mode === "forgot" && <Link href="/login">Back to sign in</Link>}
          {mode === "reset" && <Link href="/app">Go to the app</Link>}
        </p>
      </div>
    </main>
  );
}
