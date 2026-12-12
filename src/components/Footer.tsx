import Link from "next/link";
import { Logo, Sparkle } from "./Art";
import MessageForm from "./MessageForm";

const COLS: [string, [string, string][]][] = [
  ["Product", [["Email Coach","/coach"],["Scout","/scout"],["CRM enrichment","/crm"],["Pricing","/coach#pricing"]]],
  ["Solutions", [["Sellers","/for/sellers"],["Leaders","/for/leaders"],["Anyone","/for/anyone"],["Free access","/free-access"]]],
  ["Resources", [["Blog","/blog"],["Playbook","/playbook"],["Certification","/certification"],["Certificate","/certificate"]]],
  ["Support", [["Help library","/help"],["Contact","/contact"],["Weekly session","/weekly"],["Sign in","/login"]]],
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[var(--primary)] pt-[7em] text-white">
      <div className="whitespace-nowrap" aria-hidden><div className="marquee">{[0,1].map((i) => <span key={i} className="display pr-[.4em] text-[13em] leading-[1.1] opacity-90">experience the replies · experience the replies · </span>)}</div></div>
      <div className="relative z-10 -mt-[4em] flex justify-center"><Link href="/signup" className="btn btn-green text-[1.5em] shadow-[5px_6px_0_#000]"><Sparkle color="#000"/> Start free</Link></div>
      <div className="wrap mt-[6em]">
        <div className="grid4">{COLS.map(([t, links]) => <div key={t}><p className="mb-3 font-extrabold">{t}</p>{links.map(([l, h]) => <Link key={h} href={h} className="block py-1 opacity-85 hover:underline">{l}</Link>)}</div>)}</div>
        <div id="letter" className="mt-[4em] rounded-[1em] bg-white/10 p-[2em]">
          <p className="display text-[2em]">The Reply Letter</p>
          <p className="mb-4">One short, useful email about writing better email. Unsubscribe any time.</p>
          <MessageForm kind="newsletter" button="Sign up" inline/>
        </div>
      </div>
      <div className="mt-[4em] border-t border-white/25">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-[2em] text-[.9em]">
          <span>© {new Date().getFullYear()} REPLYCOACH</span><Logo/>
          <span className="flex gap-6"><Link href="/privacy">Privacy &amp; Data</Link><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}
