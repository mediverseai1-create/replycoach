"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="panel"><h1 className="text-2xl">Something went wrong</h1><button className="ab mt-3" onClick={reset}>Try again</button></div>;
}
