// src/app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold tracking-wide">
            SHIBORA <span className="text-cyan-400">AI Core</span>
          </h1>
          <nav className="hidden sm:flex gap-6 text-sm text-slate-300">
            <a href="#presale" className="hover:text-white">Presale</a>
            <a href="#token" className="hover:text-white">Tokenomics</a>
            <a href="#roadmap" className="hover:text-white">Roadmap</a>
          </nav>
          <a
            href="#connect"
            className="rounded-xl px-4 py-2 bg-cyan-500/20 ring-1 ring-cyan-400 hover:bg-cyan-500/30 transition"
          >
            Connect Wallet
          </a>
        </div>
      </header>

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
              href="#presale"
              className="rounded-xl px-6 py-3 bg-cyan-500 text-slate-950 font-semibold hover:opacity-90 transition"
            >
              Join Presale
            </a>
            <a
              href="#token"
              className="rounded-xl px-6 py-3 bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition"
            >
              View Tokenomics
            </a>
          </div>
        </div>
      </section>

      {/* Presale */}
      <section id="presale" className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h3 className="text-xl font-semibold">Presale</h3>
            <p className="mt-2 text-slate-300 text-sm">
              Replace this with your smart-contract interaction. This is a stub UI.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10">
                <p className="text-sm text-slate-300">Price</p>
                <p className="text-2xl font-bold">0.001 ETH / SHIBORA</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10">
                <p className="text-sm text-slate-300">Sold</p>
                <p className="text-2xl font-bold">0 / 1,000,000</p>
              </div>
            </div>

            <form className="mt-6 flex flex-col sm:flex-row gap-3">
              <input
                type="number"
                placeholder="Amount"
                className="w-full rounded-xl bg-white/[0.03] px-4 py-3 ring-1 ring-white/10 outline-none focus:ring-cyan-400/60"
              />
              <button
                type="button"
                className="rounded-xl px-6 py-3 bg-cyan-500 text-slate-950 font-semibold hover:opacity-90 transition"
              >
                Buy (stub)
              </button>
            </form>

            <p className="mt-3 text-xs text-slate-400">
              * Connect wallet & write contract logic later.
            </p>
          </div>

          <div id="connect" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h4 className="font-semibold">Wallet</h4>
            <p className="mt-2 text-slate-300 text-sm">
              Placeholder for your connect wallet button.
            </p>
            <button className="mt-4 w-full rounded-xl px-4 py-3 bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition">
              Connect Wallet (stub)
            </button>
            <div className="mt-6 text-sm text-slate-300 space-y-1">
              <p>Network: Ethereum</p>
              <p>Address: —</p>
              <p>Balance: —</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tokenomics */}
      <section id="token" className="mx-auto max-w-6xl px-6 pb-14">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h3 className="text-xl font-semibold">Tokenomics</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10">
              <p className="text-sm text-slate-300">Total Supply</p>
              <p className="text-2xl font-bold">1,000,000,000</p>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10">
              <p className="text-sm text-slate-300">Presale</p>
              <p className="text-2xl font-bold">25%</p>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10">
              <p className="text-sm text-slate-300">Liquidity</p>
              <p className="text-2xl font-bold">20%</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-300">
            Edit the numbers above to match your token plan.
          </p>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h3 className="text-xl font-semibold">Roadmap</h3>
          <ol className="mt-4 space-y-3 text-slate-300 text-sm list-decimal list-inside">
            <li>Website & Presale launch</li>
            <li>Token listing & liquidity</li>
            <li>AI Core features rollout</li>
          </ol>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} SHIBORA AI Core. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
