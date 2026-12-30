import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-tdsa-black px-6 text-white">
      <section className="max-w-xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-tdsa-silver">The Data Science Academy</p>
        <h1 className="text-4xl font-bold sm:text-6xl">Smart Building Simulator</h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Step inside the TDSA building. Choose an avatar, explore building spaces,
          and complete your first simulated BMS orientation.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/courses/bms/lessons/00-01" className="inline-flex min-h-12 items-center justify-center bg-tdsa-red px-6 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400">
            Start Lesson 00.01 →
          </Link>
          <Link href="/simulator" className="inline-flex min-h-12 items-center justify-center border border-tdsa-silver px-6 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400">
            Enter TDSA simulator
          </Link>
        </div>
        <p className="mt-5 text-sm text-slate-400">Phase 2C · First LMS lesson · Proposed, session-only progress</p>
      </section>
    </main>
  );
}
