"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // replace with real auth state

  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between wallet-body-font">

      {/* LEFT: PROFILE */}
      <div className="flex items-center gap-3 cursor-pointer hover:opacity-80">
        <span className="text-white text-sm tracking-wide">Paisa</span>
      </div>

      {/* RIGHT: NAV OPTIONS */}
      <div className="flex items-center gap-8 text-sm">
        <Link href="/wallet" className="hover:text-yellow-400 text-white transition">Wallet</Link>
        <Link href="/trader" className="hover:text-yellow-400 text-white transition">Trader</Link>
        <Link href="/crypto" className="hover:text-yellow-400 text-white  transition">Crypto</Link>

      </div>
    </nav>
  );
}
