import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mk">
      <div className="bg-[linear-gradient(90deg,#220d55,#5318cc,#220d55)] px-4 py-[.8em] text-white">
        <div className="flex flex-wrap items-center justify-center gap-x-[1.6em] gap-y-2 text-center">
          <p className="display text-[1.15em]">Meet Scout, your AI outreach agent</p>
          <p className="opacity-75 max-[767px]:hidden">Research leads and draft emails you approve.</p>
          <Link href="/scout" className="tag-sm !transform-none border-2 border-black bg-[var(--green)] text-black">See how →</Link>
        </div>
      </div>
      <Nav/>
      <main>{children}</main>
      <Footer/>
    </div>
  );
}
