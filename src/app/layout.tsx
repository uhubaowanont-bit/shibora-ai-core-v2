import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SHIBORA AI Core",
  description: "Landing and Presale for SHIBORA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <header className="border-b border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <a href="/" className="text-lg font-semibold tracking-wide">
              SHIBORA <span className="text-cyan-400">AI Core</span>
            </a>
            <nav className="hidden sm:flex gap-6 text-sm text-slate-300">
              <a href="/presale" className="hover:text-white">Presale</a>
              <a href="/tokenomics" className="hover:text-white">Tokenomics</a>
              <a href="/roadmap" className="hover:text-white">Roadmap</a>
            </nav>
            <a
              href="/presale#connect"
              className="rounded-xl px-4 py-2 bg-cyan-500/20 ring-1 ring-cyan-400 hover:bg-cyan-500/30 transition"
            >
              Connect Wallet
            </a>
          </div>
        </header>
        {children}
        <footer className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-400">
            © {new Date().getFullYear()} SHIBORA AI Core. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
