"use client";
import { useState } from "react";

export default function Tabs({ items }: { items: { name: string; text: string; art: React.ReactNode }[] }) {
  const [i, set] = useState(0);
  return (
    <div className="grid2 items-center">
      <div>{items[i].art}</div>
      <div>
        <div role="tablist" className="grid gap-[.8em]">
          {items.map((t, n) => (
            <button key={t.name} role="tab" aria-selected={n === i} type="button" onClick={() => set(n)} className={`rounded-[1em] border-2 p-[1.2em] text-left transition ${n === i ? "border-black bg-white shadow-[5px_6px_0_#000]" : "border-transparent bg-[var(--gray)]"}`}>
              <span className="display block text-[1.7em]">{t.name}</span>
              {n === i && <span className="body-l mt-2 block">{t.text}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
