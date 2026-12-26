import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <section className="max-w-xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-400">The Data Science Academy</p>
        <h1 className="text-4xl font-bold sm:text-6xl">Smart Building Simulator</h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Step inside the training hall. Choose an avatar, explore building spaces,
          and complete your first simulated BMS orientation.
        </p>
        <Link href="/simulator" className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-cyan-300 px-6 py-3 font-semibold text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200">
          Enter TDSA simulator →
        </Link>
        <p className="mt-5 text-sm text-slate-400">V0.1 · Single player · Desktop and touch controls</p>
      </section>
    </main>
  );
}
