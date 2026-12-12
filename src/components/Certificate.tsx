"use client";
import { useState } from "react";

export default function Certificate({ title = "Honorary Email Wizard" }: { title?: string }) {
  const [name, setName] = useState("");
  const [made, setMade] = useState("");
  const draw = () => {
    const c = document.createElement("canvas"); c.width = 1600; c.height = 1130;
    const x = c.getContext("2d")!;
    x.fillStyle = "#f7f4ee"; x.fillRect(0, 0, 1600, 1130);
    x.strokeStyle = "#6a2be9"; x.lineWidth = 24; x.strokeRect(50, 50, 1500, 1030);
    x.textAlign = "center"; x.fillStyle = "#220d55";
    x.font = "700 44px sans-serif"; x.fillText("REPLYCOACH CERTIFICATE", 800, 250);
    x.font = "700 80px sans-serif"; x.fillText(title, 800, 400);
    x.font = "400 36px sans-serif"; x.fillText("awarded to", 800, 510);
    x.font = "italic 700 96px serif"; x.fillStyle = "#6a2be9"; x.fillText(made, 800, 660, 1300);
    x.fillStyle = "#220d55"; x.font = "400 36px sans-serif"; x.fillText("for writing with the reader in mind", 800, 770);
    x.fillText(new Date().toLocaleDateString("en-GB", { dateStyle: "long" }), 800, 960);
    const a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = "replycoach-certificate.png"; a.click();
  };
  return (
    <div>
      <form className="row" onSubmit={(e) => { e.preventDefault(); setMade(name.trim()); }}>
        <input className="field !w-[18em] max-w-full" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" maxLength={60} required />
        <button className="btn btn-green">Make my certificate</button>
      </form>
      <p className="mt-3 text-[.85em] opacity-60">We don&apos;t save your name. It stays in your browser.</p>
      {made && <div className="mt-[2em] rounded-[1em] border-[.6em] border-[var(--primary)] bg-[#f7f4ee] p-[3em] text-center text-[var(--ink)]"><p className="font-extrabold">REPLYCOACH CERTIFICATE</p><p className="h-m my-3">{title}</p><p className="display text-[2.6em] text-[var(--primary)]">{made}</p><button type="button" className="btn btn-primary mt-[1.4em]" onClick={draw}>Download PNG</button></div>}
    </div>
  );
}
