import type { Metadata } from "next";
import Certificate from "@/components/Certificate";
export const metadata: Metadata = { title: "Your certificate" };

export default function Page() {
  return <section className="sec bg-[var(--violet)]"><div className="wrap !max-w-[56em]"><h1 className="h-l mb-[.5em]">Become an honorary #EmailWizard</h1><p className="lead mb-[1.6em]">Type your name, download it, share it, frame it.</p><Certificate /></div></section>;
}
