// Original illustrations drawn in SVG/HTML; no third-party assets.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[.45em] ${className}`}>
      <svg width="1.6em" height="1.6em" viewBox="0 0 32 32" aria-hidden><path d="M3 5h26v18H16l-8 7v-7H3z" fill="currentColor"/><path d="M10 14l4.5 4.5L23 10" stroke="var(--green)" strokeWidth="3.6" fill="none"/></svg>
      <span className="font-extrabold tracking-[.08em]">REPLYCOACH</span>
    </span>
  );
}

export function Sparkle({ className = "", color = "var(--green)" }: { className?: string; color?: string }) {
  return <svg viewBox="0 0 24 24" className={className} width="1.6em" height="1.6em" aria-hidden><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill={color}/></svg>;
}

export function Envelope({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 250" className={className} aria-hidden>
      <g transform="rotate(8 130 125)" stroke="#000" strokeWidth="5" strokeLinejoin="round">
        <path d="M30 108L130 30l100 78v108H30z" fill="#fff" strokeWidth="22" stroke="#fff"/>
        <path d="M30 108L130 30l100 78v108H30z" fill="#4a1bb5"/>
        <rect x="58" y="62" width="144" height="120" rx="10" fill="var(--green)"/>
        <path d="M92 98h76v46h-42l-20 17v-17H92z" fill="#6a2be9"/><path d="M112 119l13 13 24-24" fill="none" stroke="#fff" strokeWidth="9"/>
        <path d="M30 108l100 70 100-70v108H30z" fill="#7a3df0"/>
        <path d="M30 216l78-55M230 216l-78-55" fill="none"/>
      </g>
    </svg>
  );
}

export function Ribbon({ text, className = "" }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={`spin ${className}`} aria-hidden>
      <path id="ring" d="M200 200m-160 0a160 160 0 1 1 320 0a160 160 0 1 1-320 0" fill="none" stroke="var(--primary)" strokeWidth="66"/>
      <text fill="#fff" fontSize="38" fontWeight="700" fontFamily="var(--font-display)" dy="13"><textPath href="#ring" textLength="995">{text}</textPath></text>
    </svg>
  );
}

export function Portrait({ tone = "#4a1bb5", accent = "var(--green)", className = "" }: { tone?: string; accent?: string; className?: string }) {
  return (
    <svg viewBox="0 0 420 380" className={className} preserveAspectRatio="xMidYMax meet" aria-hidden>
      <circle cx="210" cy="200" r="165" fill={tone} opacity=".18"/>
      <path d="M70 380c8-95 62-140 140-140s132 45 140 140z" fill={tone}/>
      <circle cx="210" cy="150" r="78" fill="#c98c6b"/>
      <path d="M128 148c-6-70 40-108 92-104 52 3 82 42 72 100-20-30-48-22-78-48-20 28-50 46-86 52z" fill="#26130d"/>
      <g fill="none" stroke="#111" strokeWidth="5"><circle cx="180" cy="158" r="21"/><circle cx="242" cy="158" r="21"/><path d="M201 156q10-7 20 0"/></g>
      <path d="M183 194q28 26 56 0" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round"/>
      <rect x="125" y="302" width="175" height="78" rx="8" fill="#222"/><circle cx="212" cy="341" r="13" fill={accent}/>
    </svg>
  );
}

export function ScoreMock() {
  return (
    <div className="relative mx-auto h-[24em] w-full max-w-[30em] text-black">
      <div className="absolute left-0 top-[3em] flex flex-col gap-[1em] rounded-[1em] bg-white p-[.8em]">{["✓","☺","⚡"].map((i) => <span key={i} className="grid h-[2.4em] w-[2.4em] place-items-center rounded-[.6em] bg-[var(--violet)]">{i}</span>)}</div>
      <div className="absolute left-[5em] top-[1em] w-[20em] rounded-[1em] bg-white p-[1.6em] shadow-xl">
        <div className="display text-[5em] leading-none text-[var(--primary)]">92</div>
        <p className="font-extrabold">Ready to send.</p>
        <div className="mt-[1em] h-[.6em] rounded-full bg-[linear-gradient(90deg,var(--violet)_0_25%,var(--lavender)_25%_75%,var(--primary)_75%)]"/>
        <p className="mt-[2em] text-[.85em] font-bold">Tones detected</p>
        <div className="mt-[.5em] flex gap-[.5em] text-[.85em] font-bold"><span className="rounded bg-[var(--yellow)] px-2">#Friendly</span><span className="rounded bg-[var(--orange)] px-2">#Curious</span></div>
      </div>
      <ul className="float absolute bottom-0 right-0 rounded-[1em] bg-white p-[1.2em] font-bold shadow-xl">{["Subject","Clarity","One ask"].map((x) => <li key={x} className="my-[.4em]"><span className="mr-2 rounded bg-[var(--green)] px-1">✓</span>{x}</li>)}</ul>
    </div>
  );
}

export function CardMock({ title, lines, chip }: { title: string; lines: string[]; chip: string }) {
  return (
    <div className="mx-auto w-full max-w-[28em] rounded-[1.2em] border-2 border-black bg-white p-[1.8em] text-black shadow-[8px_10px_0_#000]">
      <span className="rounded-full bg-[var(--green)] px-[.9em] py-[.3em] text-[.85em] font-extrabold">{chip}</span>
      <h4 className="mt-[.8em] text-[1.6em]">{title}</h4>
      {lines.map((l) => <p key={l} className="mt-[.8em] rounded-[.7em] bg-[var(--gray)] p-[.9em]">{l}</p>)}
    </div>
  );
}

export function Phone() {
  return (
    <div className="mx-auto w-[17em] rounded-[2.4em] border-[.6em] border-black bg-white p-[1.2em] text-black">
      <div className="mx-auto mb-[1em] h-[.5em] w-[5em] rounded-full bg-black"/>
      <p className="text-[.8em] text-gray-500">Subject</p><p className="font-extrabold">your onboarding plan</p>
      {["Hi Sam, saw you are adding four reps this quarter.","New hires often wait weeks for email feedback.","Would a short example help?"].map((t) => <p key={t} className="mt-[1em]">{t}</p>)}
      <div className="mt-[1.4em] rounded-[.8em] bg-[var(--green)] p-[.7em] text-center font-extrabold">Fits one screen ✓</div>
    </div>
  );
}
