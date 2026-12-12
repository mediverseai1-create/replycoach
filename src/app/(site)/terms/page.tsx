import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { TERMS } from "@/lib/legal";
export const metadata: Metadata = { title: "Terms of service" };

export default function Page() {
  return <section className="sec"><div className="wrap !max-w-[60em]"><h1 className="h-l mb-[.6em]">Terms of service</h1><Prose text={TERMS} /></div></section>;
}
