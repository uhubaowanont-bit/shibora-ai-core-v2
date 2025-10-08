// src/app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.15),transparent_60%)]" />
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <p className="text-cyan-400/80 text-sm tracking-widest">NEXT.JS + TAILWIND</p>
          <h2 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight">
            Build the <span className="text-cyan-400">SHIBORA</span> AI ecosystem
          </h2>
          <p className="mt-5 text-slate-300 max-w-2xl mx-auto">
            Landing & Presale starter page. Replace copy, hook up your wallet,
            and ship to production with Vercel.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/presale"
              className="rounded-xl px-6 py-3 bg-cyan-500 text-slate-950 font-semibold hover:opacity-90 transition"
            >
              Join Presale
            </a>
            <a
              href="/tokenomics"
              className="rounded-xl px-6 py-3 bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition"
            >
              View Tokenomics
            </a>
          </div>
        </div>
      </section>

      {/* Presale teaser */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h3 className="text-xl font-semibold">Presale</h3>
          <p className="mt-2 text-slate-300 text-sm">
            Go to <a className="text-cyan-400 underline" href="/presale">/presale</a> to buy (stub) and connect wallet.
          </p>
        </div>
      </section>
    </main>
  );
}
