"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window { ethereum?: any }
}

export default function ConnectWallet() {
  const [addr, setAddr] = useState<string | null>(null);
  const [network, setNetwork] = useState("—");
  const [balance, setBalance] = useState("—");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!window.ethereum) return;
    window.ethereum.request({ method: "eth_accounts" }).then((a: string[]) => {
      if (a?.[0]) onAccounts(a);
    });
    window.ethereum.on?.("accountsChanged", onAccounts);
    window.ethereum.on?.("chainChanged", () => location.reload());
    return () => window.ethereum?.removeListener?.("accountsChanged", onAccounts);
  }, []);

  async function onAccounts(a: string[]) {
    if (!a || a.length === 0) { setAddr(null); setBalance("—"); return; }
    const address = a[0]; setAddr(address); setError(null);
    try {
      const chainId = await window.ethereum.request({ method: "eth_chainId" });
      const id = parseInt(chainId, 16);
      setNetwork(id === 1 ? "Ethereum" : `Chain ${id}`);
      const balHex = await window.ethereum.request({ method: "eth_getBalance", params: [address, "latest"]});
      const eth = Number.parseFloat((parseInt(balHex, 16) / 1e18).toFixed(4));
      setBalance(`${eth} ETH`);
    } catch (e: any) { setError(e?.message ?? "Failed to read wallet."); }
  }

  async function connect() {
    if (!window.ethereum) { setError("No wallet found. Install MetaMask."); return; }
    try {
      const a: string[] = await window.ethereum.request({ method: "eth_requestAccounts" });
      onAccounts(a);
    } catch (e: any) { setError(e?.message ?? "User rejected."); }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <h4 className="font-semibold">Wallet</h4>
      <p className="mt-2 text-slate-300 text-sm">MetaMask / EIP-1193 compatible.</p>
      {!addr ? (
        <button onClick={connect}
          className="mt-4 w-full rounded-xl px-4 py-3 bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition">
          Connect Wallet
        </button>
      ) : (
        <div className="mt-4 rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10">
          <p className="text-sm text-slate-300">Connected</p>
          <p className="font-mono break-all">{addr}</p>
        </div>
      )}
      <div className="mt-4 text-sm text-slate-300 space-y-1">
        <p>Network: {network}</p>
        <p>Balance: {balance}</p>
      </div>
      {error && <p className="mt-3 text-xs text-rose-400">{error}</p>}
    </div>
  );
}
