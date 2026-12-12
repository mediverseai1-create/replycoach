import Link from "next/link";
export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-[var(--primary)] p-8 text-center text-white"><div><h1 className="text-6xl">That page bounced.</h1><p className="mt-4">The address does not exist.</p><Link href="/" className="btn btn-green mt-6">Back home</Link></div></main>;
}
