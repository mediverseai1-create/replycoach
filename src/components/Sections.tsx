import Link from "next/link";
import { CardMock, Envelope, Phone, Ribbon, ScoreMock, Sparkle } from "./Art";
import Pricing from "./Pricing";

const Stars = () => <div className="stars pointer-events-none absolute inset-0 opacity-60" aria-hidden />;

export function Hero() {
  return (
    <section className="relative -mt-px overflow-hidden bg-[var(--primary)] pb-[11em] pt-[4em] text-white">
      <Stars />
      <div className="wrap relative grid items-center gap-[2em] min-[992px]:grid-cols-[4fr_1fr]">
        <h1 className="h-xl">Write emails<br />that get<br />replies</h1>
        <div className="relative mx-auto w-[15em] max-w-full">
          <Envelope className="float w-full" />
          <Sparkle className="absolute -right-4 top-4" color="#fff" />
          <Sparkle className="absolute -left-4 bottom-6" color="#fff" />
        </div>
      </div>
      <div className="wrap relative mt-[5em] grid min-[992px]:grid-cols-2">
        <span />
        <div>
          <p className="lead">ReplyCoach is the AI email coach for people who sell, hire and ask for things by email.</p>
          <p className="body-l mt-[1.2em] opacity-90">Get a score on every draft, fix what is holding back replies, let AI write a first version from your notes, and check how it reads on a phone before you send.</p>
          <div className="row mt-[2em]"><Link href="/signup" className="btn btn-light">Score an email free</Link><Link href="/contact?topic=demo" className="btn btn-ghost">Book a team demo</Link></div>
        </div>
      </div>
    </section>
  );
}

export function ProofCards() {
  const cards = [
    ["var(--yellow)", "Every draft", "0–100 score", "from 8 writing checks"],
    ["var(--pink)", "Every reader", "Phone preview", "before you press send"],
    ["var(--orange)", "Every team", "One dashboard", "for scores and replies"],
  ];
  return (
    <div className="wrap relative z-10 -mt-[6em]">
      <div className="grid3">
        {cards.map(([bg, t, a, b]) => (
          <div key={t} className="card" style={{ background: bg }}>
            <p className="font-extrabold">{t}</p>
            <p className="mt-[1em] text-[1.15em]"><b>{a}</b></p>
            <p className="text-[1.15em]">{b}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Stands where the reference embeds a product video. */
export function Demo() {
  return (
    <div className="rounded-[1.2em] bg-[linear-gradient(135deg,#220d55,#6a2be9)] p-[2em] text-white">
      <p className="mb-[1em] font-bold">Product walkthrough · sample email</p>
      <ScoreMock />
    </div>
  );
}

export function Secret() {
  return (
    <section className="sec overflow-hidden">
      <div className="wrap relative">
        <Ribbon text="ReplyCoach, of course! • ReplyCoach, of course! •" className="absolute -right-[8em] -top-[4em] w-[34em] max-[991px]:opacity-20" />
        <h2 className="h-xl relative">The <span className="tag">#secret</span><br />to more<br />replies!</h2>
        <div className="relative mt-[3em] grid items-center gap-[3em] min-[992px]:grid-cols-2">
          <div>
            <p className="lead">ReplyCoach helps sellers and recruiters write short, personal emails that earn answers. It scores your email or template, explains each problem in plain words, then AI offers a rewrite you can accept or ignore.</p>
            <div className="row mt-[2em]"><Link href="/signup" className="btn btn-dark">Start free</Link><Link href="/coach" className="btn btn-light">Explore the coach</Link></div>
          </div>
          <Demo />
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { t: "Find what costs you replies", d: "The coach scores your email or template and points to what hurts it: too long, hard to read, all about you, or asking for three things at once. Fix them and watch the number move as you type.", art: <ScoreMock /> },
  { t: "Personalise without the tab maze", d: "Paste what you know about the person, such as a job post, a profile summary or your own notes. The assistant suggests openers tied to those facts, and tells you when there is not enough to go on.", art: <CardMock chip="Personalise" title="Openers from your notes" lines={["Saw you are hiring four reps this quarter.", "Your note on shorter onboarding stood out to me."]} /> },
  { t: "Grow into an email wizard", d: "Each score comes with the reason behind it, so the habits stick. Your history shows how your writing changes week by week and which sent emails were answered.", art: <CardMock chip="History" title="Your last four drafts" lines={["Draft 1 · score 48", "Draft 2 · score 67", "Draft 3 · score 81", "Draft 4 · score 92"]} /> },
  { t: "Level up the whole team", d: "Managers see average score, emails written and reply rate per person, without reading anyone's inbox. Coach the people who need it and test templates before they spread.", art: <CardMock chip="Team" title="Coaching dashboard" lines={["Average score by person", "Replies marked against emails sent", "Who to coach next"]} /> },
];

export function Magic() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="mb-[4em] text-right"><h2 className="h-xl">See <span className="tag">#themagic</span></h2></div>
        <div className="grid gap-[2em]">
          {FEATURES.map((f, i) => (
            <div key={f.t} className="sticky grid items-center gap-[3em] overflow-hidden rounded-[1.6em] bg-[#2e1465] p-[3em] text-white min-[992px]:grid-cols-2" style={{ top: `${7 + i}em` }}>
              <div className="absolute -right-[6em] -top-[10em] h-[20em] w-[30em] rotate-12 bg-[var(--lavender)] opacity-60" aria-hidden />
              <div className="relative">{f.art}</div>
              <div className="relative">
                <h3 className="h-m">{f.t}</h3>
                <p className="mt-[2em] font-extrabold">0{i + 1} /</p>
                <p className="body-l mt-[1em] max-w-[28em]">{f.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PLACES: [string, string][] = [["Gmail", "#ea4335"], ["Outlook", "#0a64c2"], ["Apple Mail", "#1c9bf6"], ["Outreach", "#5952ff"], ["Salesloft", "#0d5c43"], ["HubSpot", "#ff5c35"], ["Apollo", "#0b0b0b"], ["Any CSV tool", "#6a2be9"]];

export function Everywhere() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-[2em]">
          <h2 className="h-xl">Make <span className="tag !text-[.5em]">email coaching magic</span><br />happen</h2>
          <h2 className="h-xl text-right">every<br />where</h2>
        </div>
        <div className="mt-[3em] grid items-end gap-[3em] min-[992px]:grid-cols-[2fr_1fr]">
          <div className="grid4">
            {PLACES.map(([n, c]) => (
              <div key={n} className="grid place-items-center gap-[1em] rounded-[1em] bg-[var(--gray)] py-[2.4em]">
                <span className="display grid h-[2.6em] w-[2.6em] place-items-center rounded-[.6em] text-[1.6em] text-white" style={{ background: c }}>{n[0]}</span>
                <span className="body-l">{n}</span>
              </div>
            ))}
          </div>
          <p className="lead">Keep your tools. Open a finished draft in Gmail, Outlook or your mail app in one click, or export a CSV for your sending platform.<span className="mt-2 block text-[.7em] opacity-60">Product names belong to their owners. No partnership is implied.</span></p>
        </div>
      </div>
    </section>
  );
}

const ROLES = [
  { key: "sellers", bg: "var(--pink)", name: "Sellers", text: "Buyers skim. A seller gets a few seconds to show the email is worth reading. ReplyCoach helps you spend them on the buyer's problem instead of your product sheet.", quote: "Monday, 40 prospects to reach. I score each draft, cut what the coach flags, and send the ones above 90.", cta: ["Start free", "/signup"], chips: ["Hit quota", "Build relationships", "Send with confidence"] },
  { key: "leaders", bg: "var(--yellow)", name: "Leaders", text: "Much of the buying process happens when your reps are not in the room. Their emails are. See which ones are doing the job and coach the rest with something more useful than a hunch.", quote: "Before our one-to-one I open the dashboard, pick the lowest-scoring habit, and we fix that one thing.", cta: ["Book a team demo", "/contact?topic=demo"], chips: ["Coach with data", "Share what works", "Onboard faster"] },
  { key: "anyone", bg: "var(--lavender)", name: "Anyone", text: "Writing to a stranger can be uncomfortable, whether you want a job, a candidate or a first customer. You should be able to email anyone without rereading it nine times.", quote: "I paste my note to a hiring manager, and the coach tells me it is twice as long as it needs to be.", cta: ["Start free", "/signup"], chips: ["Land interviews", "Hire kindly", "Ask clearly"] },
];

export function Roles() {
  return (
    <>
      {ROLES.map((r, i) => (
        <section key={r.key} className="sec" style={{ background: r.bg }}>
          <div className="wrap grid items-center gap-[4em] min-[992px]:grid-cols-2">
            <div className={i % 2 ? "min-[992px]:order-2" : ""}>
              <div className="flex flex-wrap gap-[.8em]">
                {r.chips.map((c, n) => <span key={c} className="rounded-full border-2 border-black bg-[var(--green)] px-[1em] py-[.5em] font-extrabold shadow-[3px_4px_0_#000]" style={{ transform: `rotate(${(n - 1) * 5}deg)` }}>{c}</span>)}
              </div>
              <figure className="mt-[2.5em] rounded-[1.4em] bg-[var(--primary)] p-[2.4em] text-white shadow-[6px_8px_0_#000]">
                <blockquote className="lead">“{r.quote}”</blockquote>
                <figcaption className="mt-[1em] text-[.9em] font-bold opacity-80">Example scenario, not a customer quote</figcaption>
              </figure>
            </div>
            <div>
              <h2 className="h-l">ReplyCoach for<br /><span className="text-[1.5em]">{r.name}</span></h2>
              <p className="body-l mt-[1.5em] max-w-[30em]">{r.text}</p>
              <div className="row mt-[2em]"><Link href={`/for/${r.key}`} className="btn btn-light">How it works</Link><Link href={r.cta[1]} className="btn btn-dark">{r.cta[0]}</Link></div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

const SCENES = [
  ["Sales development", "I write long when I am nervous. The length check keeps me honest.", "var(--lavender)"],
  ["Account executive", "My follow-ups now ask one thing instead of three.", "var(--green)"],
  ["Recruiter", "The phone preview changed how I open a candidate note.", "var(--pink)"],
  ["Founder", "With no sales team, a second pair of eyes on each email helps.", "var(--yellow)"],
  ["Job seeker", "It told me my subject line sounded like an advert. It did.", "var(--blue)"],
  ["Team lead", "We review one habit a week, using our own numbers.", "var(--orange)"],
  ["Partnerships", "Rewrites give me a second angle when I am stuck.", "var(--violet)"],
  ["Customer success", "Renewal notes read calmer and get to the point.", "#e1fa9d"],
];

export function Slider() {
  return (
    <section className="sec overflow-hidden">
      <div className="marquee py-[1em]" style={{ animationDuration: "55s" }}>
        {[...SCENES, ...SCENES].map(([who, q, bg], i) => (
          <figure key={i} aria-hidden={i >= SCENES.length} className="mx-[.8em] w-[24em] rounded-[1.2em] p-[2em]" style={{ background: bg, transform: `rotate(${i % 2 ? 4 : -4}deg)` }}>
            <blockquote className="lead">“{q}”</blockquote>
            <figcaption className="mt-[1.4em] font-extrabold">{who}<span className="block text-[.85em] font-medium">Example scenario</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="wrap mt-[3em] flex flex-wrap items-end justify-between"><h2 className="h-l">Made for</h2><h2 className="h-xl">Replies</h2></div>
    </section>
  );
}

export function Benefits() {
  const cards = [
    ["🤖", "Generative AI, kept on a lead", "var(--violet)", "Rewrites, first drafts and openers come from Google's Gemini models and are built from what you give them. Scores are not AI guesses: they come from fixed checks that give the same answer every time.", "In plain terms: the maths is predictable, the suggestions are optional, and you always decide what gets sent. 💪"],
    ["🔐", "Your data stays yours", "var(--cream)", "Each account can only reach its own records, enforced inside the database. Team leads see totals and averages, never the text of your emails.", "ReplyCoach does not connect to your inbox. It reads only what you paste or upload, and you can delete it whenever you like."],
  ];
  return (
    <section className="sec !pt-[2em]">
      <div className="wrap grid2 !max-w-[76em]">
        {cards.map(([icon, t, bg, a, b]) => (
          <div key={t} className="card" style={{ background: bg }}>
            <p className="text-[4em]">{icon}</p>
            <h3 className="body-l font-extrabold">{t}</h3>
            <p className="body-l mt-[1em]">{a}</p>
            <p className="body-l mt-[1em]">{b}</p>
          </div>
        ))}
      </div>
      <div className="mt-[3em] text-center"><Link href="/weekly" className="btn btn-light">Join the weekly training</Link></div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="sec scroll-mt-[5em]">
      <div className="wrap">
        <div className="mb-[3em] grid items-end gap-[2em] min-[992px]:grid-cols-2">
          <h2 className="h-l"><span className="tag">#emailcoach<br />pricing</span></h2>
          <div><p className="lead">The Email Coach is free to try, with no card needed. Paid plans can be billed monthly or yearly.</p><Link href="/signup" className="btn btn-dark mt-[1.4em]">Start free</Link></div>
        </div>
        <div className="mb-[3em] overflow-hidden" aria-hidden>
          <div className="marquee">{[...PLACES, ...PLACES, ...PLACES, ...PLACES].map(([n, c], i) => <span key={i} className="display px-[1.6em] text-[1.6em]" style={{ color: c }}>{n}</span>)}</div>
        </div>
        <Pricing />
        <p className="lead mx-auto mt-[3em] max-w-[34em] text-center">Students, job seekers and bootstrapped founders can ask for free access. <Link href="/free-access" className="font-extrabold text-[var(--primary)] underline">Here is how</Link>.</p>
      </div>
    </section>
  );
}

export function PhoneBand() {
  return (
    <section className="sec bg-[var(--violet)]">
      <div className="wrap grid2 items-center">
        <Phone />
        <div>
          <h2 className="h-l">Read it like they will</h2>
          <p className="body-l mt-[1.5em] max-w-[30em]">Plenty of email is opened on a phone. The preview shows your subject and paragraphs at phone width, so a wall of text is obvious before anyone else sees it.</p>
          <Link href="/signup" className="btn btn-dark mt-[2em]">Try the preview</Link>
        </div>
      </div>
    </section>
  );
}
