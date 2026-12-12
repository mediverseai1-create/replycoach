import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { POLICY } from "@/lib/legal";
export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return <section className="sec"><div className="wrap !max-w-[60em]"><h1 className="h-l mb-[.6em]">Privacy policy</h1><Prose text={POLICY} /></div></section>;
}
