import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CardMock, Phone, Portrait, ScoreMock } from "@/components/Art";
import Tabs from "@/components/Tabs";
import { ROLE_PAGES } from "@/lib/roles";

type P = { params: Promise<{ role: string }> };
const get = async (p: P["params"]) => {
  const { role } = await p;
  return Object.hasOwn(ROLE_PAGES, role) ? ROLE_PAGES[role as keyof typeof ROLE_PAGES] : undefined;
};
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const r = await get(params);
  return r ? { title: `For ${r.name.toLowerCase()}`, description: r.intro } : {};
}

export default async function RolePage({ params }: P) {
  const r = await get(params);
  if (!r) notFound();
  const tabs = r.name === "Leaders"
    ? [
        { name: "Coaching", text: "See each person's average score and reply rate, and where to help first.", art: <CardMock chip="Team" title="Coaching view" lines={["Average score per person", "Emails written", "Replies marked"]} /> },
        { name: "Insights", text: "Weekly trends and the most common missed check show whether habits are changing.", art: <CardMock chip="Insights" title="Trends" lines={["Weekly average score", "Most common failed check", "Sent versus replied"]} /> },
        { name: "Templates", text: "Score a template before the whole team starts copying it.", art: <ScoreMock /> },
      ]
    : [
        { name: "Personalisation Assistant", text: "Turn your notes about a person into openers tied to real facts.", art: <CardMock chip="Personalise" title="Openers" lines={["Congrats on opening the Leeds office.", "Your talk on hiring stuck with me."]} /> },
        { name: "Email Coach", text: "A live score with tone, reading level and the most useful fixes.", art: <ScoreMock /> },
        { name: "First draft", text: "Get past the blank page: give a few bullet points and edit the draft that comes back.", art: <CardMock chip="AI draft" title="From your bullets" lines={["• hiring 4 reps", "• onboarding takes weeks", "• offer a short example"]} /> },
        { name: "Phone preview", text: "Check how the email reads at phone width before sending.", art: <Phone /> },
      ];
  return (
    <>
      <section className="grid min-[992px]:grid-cols-2" style={{ background: r.bg }}>
        <div className="flex flex-col justify-center px-[3.6em] py-[6em] max-[767px]:px-[1.6em]">
          <h1 className="h-l">{r.h1}</h1>
          <p className="lead mt-[1.5em] max-w-[28em]">{r.intro}</p>
          <div className="row mt-[2em]"><Link href="/signup" className="btn btn-dark">Start free</Link><a href="#how" className="btn btn-light">How it works</a><Link href="/contact?topic=demo" className="btn btn-ghost">Book a team demo</Link></div>
        </div>
        <div className="relative flex flex-col justify-end" style={{ background: `color-mix(in srgb, ${r.tone} 30%, white)` }}>
          <Portrait tone={r.tone} className="h-[30em] w-full" />
          <figure className="relative m-[2em] -mt-[4em] rounded-[1em] bg-[var(--primary)] p-[2em] text-white">
            <span className="tag-sm absolute -top-[1.2em] bg-[var(--pink)] text-black">The Email Coach for {r.name}</span>
            <blockquote className="body-l">“{r.quote}”</blockquote>
            <figcaption className="mt-3 font-bold opacity-80">Example scenario</figcaption>
          </figure>
        </div>
      </section>
      <section className="sec">
        <div className="wrap text-center">
          <h2 className="h-l">{r.mission[0]} <span className="tag">{r.mission[1]}</span></h2>
          <div className="grid2 mx-auto mt-[4em] max-w-[64em] text-left"><p className="lead">{r.mission[2]}</p><p className="lead">{r.mission[3]}</p></div>
          <Link href="/signup" className="btn btn-dark mt-[3em]">Try the Email Coach free</Link>
        </div>
      </section>
      <section className="sec bg-[var(--gray)]">
        <div className="wrap grid2 items-center">
          <h2 className="h-l">the secret<br />to <span className="tag">more</span><br />replies</h2>
          <figure className="card bg-[var(--violet)]"><blockquote className="h-m">“Write about them, ask one thing, and make it easy to read.”</blockquote><figcaption className="mt-4 font-extrabold">The ReplyCoach rule of thumb</figcaption></figure>
        </div>
      </section>
      <section id="how" className="sec scroll-mt-[5em]">
        <div className="wrap">
          <h2 className="h-l">{r.tabsTitle}</h2>
          <p className="lead mb-[3em] mt-[1em] max-w-[32em]">{r.why}</p>
          <Tabs items={tabs} />
          <div className="mt-[3em] text-center"><Link href="/signup" className="btn btn-primary">Try ReplyCoach free</Link></div>
        </div>
      </section>
      <section className="sec !pt-0">
        <div className="wrap">
          <h2 className="h-l mb-[1em]">Learn with ReplyCoach</h2>
          <div className="grid3">{r.learn.map(([t, h], i) => <Link key={h} href={h} className="rounded-[1em] border-2 border-black p-[2em] transition hover:-translate-y-1 hover:shadow-[6px_8px_0_#000]" style={{ background: ["var(--violet)", "var(--cream)", "var(--blue)"][i] }}><h3 className="text-[1.8em] leading-tight">{t}</h3><p className="mt-[2em] font-extrabold">Read the guide →</p></Link>)}</div>
        </div>
      </section>
    </>
  );
}
