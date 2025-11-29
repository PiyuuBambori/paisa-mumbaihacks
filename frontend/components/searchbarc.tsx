"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CryptoSearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/crypto/${query.trim().toUpperCase()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        w-full
        flex
        justify-center
        px-4 py-3
      "
    >
      <input
        type="text"
        placeholder="Search crypto pair (BTCUSD, ETHUSDT…) "
        className="
          w-full
          max-w-3xl
          px-5 py-3
          rounded-3xl
          bg-white/5
          backdrop-blur-md
          text-white
          placeholder-gray-400
          outline-none
          border border-white/10
          shadow-[0_0_25px_rgba(255,255,255,0.08)]
          focus:shadow-[0_0_30px_rgba(120,100,255,0.5)]
          transition-all
        "
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>
  );
}
